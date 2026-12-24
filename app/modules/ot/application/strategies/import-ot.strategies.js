const fs = require("fs");
const csvParser = require("csv-parser");
const moment = require("moment"); 

class ImportOtUseCase {
  constructor(otRepository) {
    this.otRepository = otRepository;
  }

  async execute(otConfig, file, userData) {
    const filePath = file.path; 
    const otData = [];
    let errors = []; 

    try {
      let { month, year } = otConfig;
      month = month.toString().padStart(2, "0");

      if (!moment(`${year}-${month}-01`, "YYYY-MM-DD", true).isValid()) {
        throw new Error("Invalid month or year provided.");
      }

      const startDate = moment(`${year}-${month}-01`, "YYYY-MM-DD");
      const endDate = startDate.clone().endOf("month");

      await new Promise((resolve, reject) => {
        let rowIndex = 0;

        fs.createReadStream(filePath)
          .pipe(csvParser())
          .on("data", (row) => {
            rowIndex++;
            const rowDates = Object.keys(row).filter((key) =>
              key.match(/^\d{4}-\d{2}-\d{2}$/) 
            );
           
            if (rowDates.length === 0) {
              errors.push(`Row ${rowIndex}: Date format must be YYYY-MM-DD.`);
              return;
            }
            const invalidDates = rowDates.filter((date) => {
              const momentDate = moment(date, "YYYY-MM-DD", true); // Parse the date
              const formattedDate = momentDate.format("YYYY-MM-DD"); // Convert to YYYY-MM-DD
              const isValidDate = moment(formattedDate, "YYYY-MM-DD", true).isValid(); // Check if it's a valid date
              const isInRange =
                isValidDate &&
                moment(formattedDate, "YYYY-MM-DD").isBetween(
                  startDate,
                  endDate,
                  "day",
                  "[]"
                ); // Ensure it's within start and end of the month
        
              return !isValidDate || !isInRange;
            });

            if (invalidDates.length > 0) {
              errors.push(`Row ${rowIndex}: Invalid date(s) - ${invalidDates.join(", ")}`);
            } else {
              otData.push({
                ...row,
                month,
                year,
                orgId: Number(userData.org_id),
              });
            }
          })
          .on("end", () => {
            resolve();
          })
          .on("error", (err) => {
            reject(err);
          });
      });
      
      if(errors.length > 0){
        return { otData, errors };
      } else {
        const findMonthlyAttendance = await this.otRepository.findMonthlyAttendance(Number(userData?.org_id), Number(month), Number(year));

        if (Array.isArray(findMonthlyAttendance) && findMonthlyAttendance.length > 0) {
          errors.push(`You can't import OT because attendance is already approved!`);
          return { findMonthlyAttendance, errors };
        }
        
        let rowIndex = 0;
        for (const e of otData) {
          rowIndex++;
          let employee = await this.otRepository.findEmployeeByEmpCode(e.EmpCode, e.orgId)
          if(employee.length === 0){
            errors.push(`Row ${rowIndex}: Employee not found.`);
          } else {
            e.employee_id = employee[0].employee_id;
          }
        }

        if(errors.length > 0){
          return { otData, errors };
        } else {
          const transformedData = [];
          for (const entry of otData) {
            const { employee_id, orgId, ...dates } = entry;
            for (const [date, time] of Object.entries(dates)) {
              if (moment(date, "YYYY-MM-DD", true).isValid() && time !== '') {
                transformedData.push({
                  employee_id,
                  org_id: orgId,
                  date: new Date(date),
                  hour: Number(time.split(':')[0]),
                  minute: Number(time.split(':')[1]),
                  is_approve: false
                });
              }
            }
          }
          
          await this.otRepository.deleteOtData(Number(userData.org_id), startDate.add(1, 'days').toDate(), endDate.toDate());
          const CHUNK_SIZE = 100;
          for (let i = 0; i < transformedData.length; i += CHUNK_SIZE) {
            const chunk = transformedData.slice(i, i + CHUNK_SIZE);
            await this.otRepository.saveOtData(chunk);
          }
          return { message: 'Ot import successfully.', errors };
        }
      }
      
    } catch (error) {
      throw new Error("Failed to process the CSV file");
    }
  }
}

module.exports = ImportOtUseCase;

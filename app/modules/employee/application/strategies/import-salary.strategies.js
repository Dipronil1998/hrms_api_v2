const fs = require('fs');
const csvParser = require('csv-parser');

class ImportCSVStrategies {
    constructor(employeeRepository, organizationRepository) {
        this.employeeRepository = employeeRepository;
        this.organizationRepository = organizationRepository;
    }

    async execute(file, orgId) {
        const filePath = file.path;
        return new Promise((resolve, reject) => {
            const results = [];
            fs.createReadStream(filePath)
                .pipe(csvParser())
                .on('data', (row) => {
                    results.push(row);
                })
                .on('end', async () => {
                    resolve(results);
                })
                .on('error', (error) => reject(error));
        });
    }
}

module.exports = ImportCSVStrategies;

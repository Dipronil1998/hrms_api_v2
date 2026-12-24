const CreateAllowanceUseCase = require('../strategies/create-allowance.strategies');
const GetAllowanceMasterUseCase = require('../strategies/get-all-master-allowance.strategies');
const CreateHolidayUseCase = require('../strategies/create-holiday.strategies');
const GetAllHolidayUseCase = require('../strategies/list-holiday.strategies');
const CreatePatxUseCase = require('../strategies/create-ptax.strategies');
const GetPtaxUseCase = require('../strategies/get-ptax.strategies');
const GetPtaxByIdUseCase = require('../strategies/get-ptax-by-id.strategies');
const UpdatePtaxByIdUseCase = require('../strategies/update-ptax-by-id.strategies');
const CreateLWFUseCase = require('../strategies/create-lwf.strategies');
const UpdateLWFUseCase = require('../strategies/update-lwf.strategies');
const GetLWFUseCase = require('../strategies/get-lwf.strategies');
const GetOneLWFUseCase = require('../strategies/get-one-lwf.strategies');

const UpdateAllowanceMasterUseCase = require('../strategies/update-allowance.strategies');
const FindOneAllowanceMasterUseCase = require('../strategies/get-one-master-allowance.strategies');
const CreateESIUseCase = require("../strategies/create-esi.strategies");
const GetESIUseCase = require('../strategies/get-esi.strategies');
const GetOneESIUseCase = require('../strategies/get-one-esi.strategies');
const UpdateESIUseCase = require('../strategies/update-esi.strategies');
const GetOneHolidayUseCase =require('../strategies/get-one-holiday.strategies');
const  UpdateHolidayUseCase =require('../strategies/update-holiday.strategies');

class AdminService {
  constructor({ adminRepository }) {
    this.createAllowanceUseCase = new CreateAllowanceUseCase(adminRepository);
    this.getAllowanceMasterUseCase = new GetAllowanceMasterUseCase(adminRepository);
    this.updateAllowanceMasterUseCase = new UpdateAllowanceMasterUseCase(adminRepository);
    this.findOneAllowanceMasterUseCase = new FindOneAllowanceMasterUseCase(adminRepository);

    this.createHolidayUseCase = new CreateHolidayUseCase(adminRepository);
    this.getAllHolidayUseCase = new GetAllHolidayUseCase(adminRepository);

    this.createPtaxUseCase = new CreatePatxUseCase(adminRepository);
    this.getPtaxUseCase = new GetPtaxUseCase(adminRepository);
    this.getPtaxByIdUseCase = new GetPtaxByIdUseCase(adminRepository);
    this.updatePtaxByIdUseCase = new UpdatePtaxByIdUseCase(adminRepository);
    this.createLWFUseCase = new CreateLWFUseCase(adminRepository);
    this.updateLWFUseCase = new UpdateLWFUseCase(adminRepository);
    this.getLWFUseCase = new GetLWFUseCase(adminRepository);
    this.getOneLWFUseCase = new GetOneLWFUseCase(adminRepository);

    this.createESIUseCase = new CreateESIUseCase(adminRepository);
    this.getESIUseCase = new GetESIUseCase(adminRepository);
    this.getOneESIUseCase = new GetOneESIUseCase(adminRepository)
    this.updateESIUseCase = new UpdateESIUseCase(adminRepository);

    this.getOneHolidayUseCase = new GetOneHolidayUseCase(adminRepository);
    this.updateHolidayUseCase = new UpdateHolidayUseCase(adminRepository);
  }

  async createAllowance(allowanceData) {
    return this.createAllowanceUseCase.execute(allowanceData);
  }

  async findAllowanceMaster(queryParams) {
    return this.getAllowanceMasterUseCase.execute(queryParams);
  }

  async updateAllowance(allowanceData, allowanceId){
    return this.updateAllowanceMasterUseCase.execute(allowanceData, allowanceId);

  }

  async findOneAllowanceMaster(allowanceId){
    return this.findOneAllowanceMasterUseCase.execute(allowanceId);
  }

  async createHoliday(holidayData) {
    return this.createHolidayUseCase.execute(holidayData);
  }

  async getAllHoliday(queryParams) {
    return this.getAllHolidayUseCase.execute(queryParams);
  }

  async getOneHoliday(holidayId) {
    return this.getOneHolidayUseCase.execute(holidayId);
  }
  async updateHoliday(holidayData, holidayId) {
    return this.updateHolidayUseCase.execute(holidayData, holidayId);
  }

  

  
  async createPtax(ptaxData) {
    return this.createPtaxUseCase.execute(ptaxData);
  }

  async getPtax(state_id) {
    return this.getPtaxUseCase.execute(state_id);
  }

  async getPtaxById(ptaxId) {
    return this.getPtaxByIdUseCase.execute(ptaxId);
  }

  async updatePtaxById(ptaxData, ptaxId) {
    return this.updatePtaxByIdUseCase.execute(ptaxData, ptaxId);
  }

  async createLWF(LWFData) {
    return this.createLWFUseCase.execute(LWFData);
  }

  async getLWF(){
    return this.getLWFUseCase.execute();
  }
  async getOneLWF(lwfId){
    return this.getOneLWFUseCase.execute(lwfId);
  }

  async updateLWF(LWFData, lwfId) {
    return this.updateLWFUseCase.execute(LWFData, lwfId);
  }

  async createESI(esiData) {
    return this.createESIUseCase.execute(esiData);
  }
  
  async getESI(){
    return this.getESIUseCase.execute();
  }

  async getOneESI(esiId){
    return this.getOneESIUseCase.execute(esiId);
  }

  async updateESI(esiData, esiId) {
    return this.updateESIUseCase.execute(esiData, esiId);
  }
}

module.exports = AdminService;
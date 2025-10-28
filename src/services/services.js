const {
  AppDataSource
} = require('../database/database');
const {
  HealthCheck
} = require('../models/models');

class HealthCheckService {
  constructor() {
    this.health_checkRepository = AppDataSource.getRepository(HealthCheck);
  }




  async getHealthCheckById(id) {


    const health_check_res = await this.health_checkRepository.findOne({
      where: {
        id: id
      }
    });

    const health_check_one = health_check_res.toDict();

    const res = {
      "status": 200,
      "message": "This is the default message.",
      "data": {
        "health_check_one": health_check_one
      }
    }
    return res;


  }





  async getHealthCheck() {


    const health_check_res = await this.health_checkRepository.find();
    const health_check_all = health_check_res.map(health_check_res => health_check_res.toDict());

    const res = {
      "status": 200,
      "message": "This is the default message.",
      "data": {
        "health_check_all": health_check_all
      }
    }
    return res;


  }





  async createHealthCheck(health_checkData) {


    const recordToBeAdded = this.health_checkRepository.create({
      updated_at: health_checkData.updated_at || ''
    });

    const newHealthCheck = await this.health_checkRepository.save(recordToBeAdded);
    const health_check_inserted_record = newHealthCheck.toDict();


    const res = {
      "status": 200,
      "message": "This is the default message.",
      "data": {
        "health_check_inserted_record": health_check_inserted_record
      }
    }
    return res;


  }





  async updateHealthCheck(health_checkData) {


    const {
      id,
      ...updateData
    } = health_checkData

    const health_check_res = await this.health_checkRepository.findOne({
      where: {
        id: id
      }
    });

    if (!health_check_res) {
      return {
        status: 404,
        message: 'Required HealthCheck not found',
        data: {},
      };
    }

    if (updateData.id !== undefined) health_check_res.id = updateData.id;
    if (updateData.updated_at !== undefined) health_check_res.updated_at = updateData.updated_at;

    const updatedhealth_check = await this.health_checkRepository.save(health_check_res);
    const health_check_edited_record = updatedhealth_check.toDict();

    const res = {
      "status": 200,
      "message": "This is the default message.",
      "data": {
        "health_check_edited_record": health_check_edited_record
      }
    }
    return res;


  }





  async deleteHealthCheck(id) {


    const health_check_res = await this.health_checkRepository.findOne({
      where: {
        id: id
      }
    });

    if (!health_check_res) {
      return {
        status: 404,
        message: 'HealthCheck not found',
        data: {},
      };
    }

    const health_check_deleted = health_check_res.toDict();
    await this.health_checkRepository.remove(health_check_res);

    const res = {
      "status": 200,
      "message": "This is the default message.",
      "data": {
        "health_check_deleted": health_check_deleted
      }
    }
    return res;


  }
}

module.exports = {
  HealthCheckService
};
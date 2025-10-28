const { BaseEntity, Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } = require('typeorm');

class HealthCheck extends BaseEntity {
  toDict(){
    return {
      id: this.id, 
      updated_at: this.updated_at
      };
  }
}
Entity('health_check')(HealthCheck);
PrimaryGeneratedColumn({ type: 'int', name: 'id' })(HealthCheck.prototype, 'id');
  
Column({ type: 'timestamp', name: 'updated_at', nullable: true })(HealthCheck.prototype, 'updated_at');




module.exports = { HealthCheck };
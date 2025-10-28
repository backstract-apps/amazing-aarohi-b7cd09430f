const { Router } = require('express');
const { validateBody, validateQuery } = require('../middleware/validation');
const router = Router();
const { HealthCheckService } = require('../services/services');
const {
  PostHealthCheckSchema,
  PutHealthCheckIdSchema,
  GetHealthCheckIdSchema,
  DeleteHealthCheckIdSchema,
} = require('../schemas/schemas');
const health_checkService = new HealthCheckService();

/**
 * @swagger
 * tags:
 *   name: HealthCheck
 *   description: HealthCheck APIs
 */



/**
 * @swagger
 * /health_check/id/:
 *   get:
 *     summary: Get health_check by unique parameter
 *     tags: [HealthCheck]
 *     parameters:
 *       - in: query
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: health_check found
 *       404:
 *         description: health_check not found
 */
router.get('/health_check/id/', validateQuery(GetHealthCheckIdSchema), async (req, res, next) => {
  try {
    res.json(await health_checkService.getHealthCheckById(parseInt(req.query.id)));
  } catch (err) {
    next(err);
  }
});





/**
 * @swagger
 * /health_check/:
 *   get:
 *     summary: Get all health_check
 *     tags: [HealthCheck]
 *     responses:
 *       200:
 *         description: List of all health_check
 */
router.get('/health_check/', async (req, res, next) => {
  try {
    res.json(await health_checkService.getHealthCheck());
  } catch (err) {
    next(err);
  }
});





/**
 * @swagger
 * /health_check/:
 *   post:
 *     summary: Create a new health_check
 *     tags: [HealthCheck]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/PostHealthCheckRequest'
 *     responses:
 *       200:
 *         description: HealthCheck created
 */
router.post('/health_check/', validateBody(PostHealthCheckSchema), async (req, res, next) => {
  try {
    res.json(await health_checkService.createHealthCheck(req.body));
  } catch (err) {
    next(err);
  }
});




/**
 * @swagger
 * /health_check/id/:
 *   put:
 *     summary: Update health_check
 *     tags: [HealthCheck]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/PutHealthCheckRequest'
 *     responses:
 *       200:
 *         description: health_check updated
 */
router.put('/health_check/id/', validateBody(PutHealthCheckIdSchema), async (req, res, next) => {
  try {
    res.json(await health_checkService.updateHealthCheck(req.body));
  } catch (err) {
    next(err);
  }
});




/**
 * @swagger
 * /health_check/id/:
 *   delete:
 *     summary: Delete health_check by ID
 *     tags: [HealthCheck]
 *     parameters:
 *       - in: query
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: HealthCheck deleted
 */
router.delete('/health_check/id/', validateQuery(DeleteHealthCheckIdSchema), async (req, res, next) => {
  try {
    res.json(await health_checkService.deleteHealthCheck(parseInt(req.query.id)));
  } catch (err) {
    next(err);
  }
});


module.exports = router;
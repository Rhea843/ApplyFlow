import jwt from 'jsonwebtoken';
import request from 'supertest';
import { app } from '../src/app.js';
import { pool } from '../src/config/db.js';
import { afterAll, beforeAll, afterEach } from '@jest/globals';



const createdApplicationIds = [];

const userId = '91e19194-0431-4a43-ba1a-7e499ee80c33';
const anotherUserId = '449bf7f3-1a84-4d49-a17f-671652a2df45';

const token = jwt.sign(
  { userId },
  process.env.JWT_SECRET,
  { expiresIn: '1h' }
);

const anotherUserToken = jwt.sign(
  { userId: anotherUserId },
  process.env.JWT_SECRET,
  { expiresIn: '1h' }
);

let firstCompanyId;
let anotherCompanyId;

beforeAll(async () => {
  const companyName = `Dashboard Test Company ${Date.now()}`;

  const response = await request(app)
    .post('/api/companies')
    .set('Authorization', `Bearer ${token}`)
   .send({
      name: companyName,
      industry: 'Technology'
    });

  expect(response.status).toBe(201);

  firstCompanyId = response.body.data.id;

  //second company

  const anotherCompanyName = `Dashboard Test2 Company ${Date.now()}`;

  const response2 = await request(app)
    .post('/api/companies')
    .set('Authorization', `Bearer ${anotherUserToken}`)
    .send({
      name: anotherCompanyName,
      industry: 'Technology'
    });

  expect(response2.status).toBe(201);

  anotherCompanyId = response2.body.data.id;
});

const createApplication = async (status, ownerId = userId, companyId = firstCompanyId ) => {
  const dateApplied = '2026-11-24';
  const position = 'Backend Developer';
  const location = 'Lagos';

  const result = await pool.query(
    `INSERT INTO applications
    (dateapplied, userid, companyid, position, location, status)
    VALUES ($1, $2, $3, $4, $5, $6)
    RETURNING *`,
    [
      dateApplied, ownerId, companyId, position, location, status
    ]
  );

  createdApplicationIds.push(result.rows[0].id);

  return result.rows[0];
};

const createInterview = async(applicationId, status) => {

  const interviewDate = '2026-12-01';
  const interviewTime = '10:00:00';
  const timezone = 'Africa/Lagos';
  const interviewType = 'Technical';

  const result = await pool.query(
    `INSERT INTO interviews
    (application_id, interview_date, interview_time, timezone, interview_type, status )
    VALUES ($1, $2, $3, $4, $5, $6)
    RETURNING *`,
    [applicationId, interviewDate, interviewTime, timezone, interviewType, status ]
  )

  return result.rows[0];
}

describe('GET /api/dashboard/stats', () => {
  it('should reject unauthenticated requests', async () => {
    const response = await request(app)
      .get('/api/dashboard/stats');

    expect(response.status).toBe(401);
  });

  it('should return only active applications', async () => {
    // Create 3 Applied applications
   await createApplication('Applied');
   await createApplication('Applied');
   await createApplication('Applied');
   
    // Create 2 Interview applications
   await createApplication('Interview');
   await createApplication('Interview');

    // Create 2 Rejected applications
    await createApplication('Rejected');
    await createApplication('Rejected');
    // Create 1 Offer application
   await createApplication('Offer');

    // Request dashboard statistics using the user's token
    const response = await request(app)
      .get('/api/dashboard/stats')
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(200);

    // Expect activeApplications to equal 5
    expect(response.body.activeApplications).toBe(5);
  });

  it('should count only scheduled interviews', async () => {

    const application = await createApplication('Interview');

    await createInterview(application.id, 'Scheduled');
    await createInterview(application.id, 'Scheduled');

    await createInterview(application.id, 'Completed');

    await createInterview(application.id, 'Cancelled');

    await createInterview(application.id, 'Rescheduled');

    const response = await request(app)
      .get('/api/dashboard/stats')
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(200);

    expect(response.body.scheduledInterviews).toBe(2);

  })

  it('should calculate the application success rate', async () => {

    await createApplication('Offer');
    await createApplication('Offer');

    await createApplication('Rejected');
    await createApplication('Rejected');

    await createApplication('Applied');

    await createApplication('Interview');

    const response = await request(app)
      .get('/api/dashboard/stats')
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(200);

    expect(response.body.successRate).toBe(33.3);

  })

  it('should return zero for each statistic when a user has no applications', async () => {
    const response = await request(app)
      .get('/api/dashboard/stats')
      .set('Authorization', `Bearer ${anotherUserToken}`);

    expect(response.status).toBe(200);

    expect(response.body.activeApplications).toBe(0);
    expect(response.body.scheduledInterviews).toBe(0);
    expect(response.body.successRate).toBe(0);

  })

  it('should return statistics belonging only to the authenticated user', async () => {

    //first user
    const application = await createApplication('Interview');

   await createInterview(application.id, 'Scheduled');
   await createApplication('Offer');

    //second user
    const application2 = await createApplication('Interview', anotherUserId, anotherCompanyId);
    await createInterview(application2.id, 'Scheduled');
    await createInterview(application2.id, 'Scheduled');

    await createApplication('Applied', anotherUserId, anotherCompanyId);

    const response = await request(app)
      .get('/api/dashboard/stats')
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(200);

    expect(response.body.activeApplications).toBe(1);
    expect(response.body.scheduledInterviews).toBe(1);
    expect(response.body.successRate).toBe(50);

  });


});


afterEach(async () => {
  if (createdApplicationIds.length > 0) {
    await pool.query(
      'DELETE FROM applications WHERE id = ANY($1::uuid[])',
      [createdApplicationIds]
    );

    createdApplicationIds.length = 0;
  }
});

afterAll(async () => {
  if (firstCompanyId) {
    await pool.query(
      'DELETE FROM companies WHERE id = $1',
      [firstCompanyId]
    );
  }

  if (anotherCompanyId) {
    await pool.query(
      'DELETE FROM companies WHERE id = $1',
      [anotherCompanyId]
    );
  }

  await pool.end();
});
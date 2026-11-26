import  { pool }  from '../config/db.js';


export const getDashboardStats = async (req, res) => {
  try {
    const userId = req.user.userId;

    const result  = await pool.query (`
      WITH application_stats AS (
        SELECT
          COUNT(*) FILTER (
              WHERE status IN ('Applied', 'Interview')
          ) AS active_applications,

          COUNT(*) AS total_applications,

          COUNT(*) FILTER (
              WHERE status = 'Offer'
          ) AS offers

            FROM applications
            WHERE userid = $1
        ),

        interview_stats AS (
            SELECT
                COUNT(*) AS scheduled_interviews
            FROM interviews i
            JOIN applications a
                ON i.application_id = a.id
            WHERE a.userid = $1
              AND i.status = 'Scheduled'
        )

        SELECT
          active_applications AS "activeApplications",
          scheduled_interviews AS "scheduledInterviews",
          COALESCE(
            ROUND(
                offers::numeric * 100 /
                NULLIF(total_applications, 0),
                1
            ),
            0
        ) AS "successRate"
         FROM application_stats CROSS JOIN interview_stats;
  
      `,
    [userId]);

    
    res.status(200).json({
      activeApplications: Number(result.rows[0].activeApplications),
      scheduledInterviews: Number(result.rows[0].scheduledInterviews),
      successRate: Number(result.rows[0].successRate)
    });

  } catch (error) {
    console.error('Error fetching dashboard statistics:', error);
    res.status(500).json({
      message: 'Error fetching dashboard statistics'
    });
  }
};


import { pool } from '../config/db.js';
import { createCompanyValidator, updateCompanyValidator } from '../validators/company.validator.js';

export const createCompany = async (req, res) => {
  try {
    const userId = req.user.userId;
    const validatedData = createCompanyValidator.safeParse(req.body);

    if (!validatedData.success) {
      return res.status(400).json({ message: 'Invalid company data', errors: validatedData.error.issues });
    }

    const result = await pool.query(
      'INSERT INTO companies (name, website, location, userid, industry) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [validatedData.data.name, validatedData.data.website, validatedData.data.location, userId, validatedData.data.industry]
    );
    
    res.status(201).json({ message: 'Company created successfully', data: result.rows[0] });
  } catch (error) {
    console.error('Error creating company:', error);
    
    if (error.code === '23505') { // Unique violation error code
      return res.status(409).json({
      message: 'You already have a company with this name'
      });
    }

    
    return res.status(500).json({
     message: 'Error creating company'
   });
  }
};

export const fetchCompanies = async (req, res) => {
  try {
    const userId = req.user.userId;
    const result = await pool.query(`
      SELECT * FROM companies WHERE userid = $1`, 
      [userId]
    );
    res.status(200).json({ data: result.rows });
  } catch (error) {
    console.error('Error fetching companies:', error);
    return res.status(500).json({
      message: 'Error fetching companies'
    });
  }
};

export const fetchCompanyApplications = async (req, res) => {

  try{

    const userId = req.user.userId;
    const { id } = req.params;

    const result = await pool.query(
      `SELECT 1
      FROM companies
      WHERE id = $1 AND userid = $2`,
    [id, userId])

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Company not found' });
    }

    const applications = await pool.query(
      `SELECT
        id,
        companyid,
        position,
        location,
        status,
        TO_CHAR(dateapplied, 'YYYY-MM-DD') AS dateapplied
      FROM applications
      WHERE companyid = $1 AND userid = $2
      ORDER BY dateapplied DESC`,
      [id, userId]
    );

    return res.status(200).json({ data: applications.rows });

  }catch(error){
    console.error('Error fetching company applications:', error);
    return res.status(500).json({
      message: 'Error fetching company applications'
    });

  }
  

  
}

export const fetchCompanyById = async (req, res) => {
  try {
    const userId = req.user.userId;
    const companyId = req.params.id;

    const result = await pool.query(
      `SELECT * FROM companies WHERE id = $1 AND userid = $2`,
      [companyId, userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Company not found' });
    }

    res.status(200).json({ data: result.rows[0] });
  } catch (error) {
    console.error('Error fetching company:', error);
    return res.status(500).json({
      message: 'Error fetching company'
    });
  }
};

export const updateCompany = async (req, res) => {
  try {
    const userId = req.user.userId;
    const companyId = req.params.id;
    const validatedData = updateCompanyValidator.safeParse(req.body);

    if (!validatedData.success) {
      return res.status(400).json({ message: 'Invalid company data', errors: validatedData.error.issues });
    }

    const result = await pool.query(
      `UPDATE companies SET name = COALESCE($1, name), website = COALESCE($2, website), location = COALESCE($3, location), industry = COALESCE($4, industry) WHERE id = $5 AND userid = $6 RETURNING *`,
      [validatedData.data.name, validatedData.data.website, validatedData.data.location, validatedData.data.industry, companyId, userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Company not found' });
    }

    res.status(200).json({ message: 'Company updated successfully', data: result.rows[0] });
  } catch (error) {
    console.error('Error updating company:', error);

    if (error.code === '23505') {
      return res.status(409).json({
        message: 'You already have a company with this name'
      });
    }

    return res.status(500).json({
      message: 'Error updating company'
    });
  }
};

export const deleteCompany = async (req, res) => {
  try {
    const userId = req.user.userId;
    const companyId = req.params.id;

    const result = await pool.query(
      `DELETE FROM companies WHERE id = $1 AND userid = $2 RETURNING *`,
      [companyId, userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Company not found' });
    }

    res.status(200).json({ message: 'Company deleted successfully', data: result.rows[0] });
  } catch (error) {
    console.error('Error deleting company:', error);

    if (error.code === '23503') { // Foreign key violation error code
      return res.status(409).json({
      message: 'Cannot delete company because it has existing applications'
      });
    }

    return res.status(500).json({
      message: 'Error deleting company'
    });
  }
};
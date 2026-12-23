

export const CreateApplication = async({applicationData, token}) => {
  const response = await fetch('/api/applications', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(applicationData),
  });

  const data = await response.json();

   if (!response.ok) {
    throw new Error(data.message || 'Error creating application');
  }

  return data;
}

export const getApplications = async (token, params = {}) => {

  const queryString = new URLSearchParams(params).toString();
  
  const response = await fetch(`/api/applications?${queryString}`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
    },
    
  })

  const data = await response.json();

   if (!response.ok) {
    throw new Error(data.message || 'Error fetching application');
  }

  return data;
};

export const deleteApplication = async (id, token) => {
  const response = await fetch(`/api/applications/${id}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

   if (!response.ok) {
    throw new Error(data.message || 'Error deleting application');
  }

  return data;
};

export const updateApplication = async ({id, applicationData, token}) => {
  const response = await fetch(`/api/applications/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(applicationData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Error updating application');
  }

  return data;
};

export const getApplicationById = async (id, token) => {
  const response = await fetch(`/api/applications/${id}`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Error fetching application');
  }

  return data;
};

export const getApplicationActivities = async (id, token) => {
  const response = await fetch(`/api/applications/${id}/activities`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Error fetching application activities');
  }

  return data;
};



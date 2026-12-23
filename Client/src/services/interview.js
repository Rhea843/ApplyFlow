
export const getInterviews = async (token) => {
  const response = await fetch('/api/interviews', {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Error fetching interviews');
  }

  return data;
};

export const createInterview = async ({ interviewData, token }) => {
  const response = await fetch('/api/interviews', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(interviewData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Error scheduling interview');
  }

  return data;
};


export const updateInterview = async ({ id, interviewData, token }) => {
  const response = await fetch(`/api/interviews/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(interviewData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Error updating interview');
  }

  return data;
};

export const deleteInterview = async ({ id, token }) => {
  const response = await fetch(`/api/interviews/${id}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Error deleting interview');
  }

  return data;
};

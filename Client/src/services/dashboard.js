

export const getDashboardStats = async (token) => {
  const response = await fetch('/api/dashboard/stats', {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
    },
    
  });

  const data = await response.json();

   if (!response.ok) {
    throw new Error(data.message || 'Error fetching dashboard statistics');
  }

  return data;
}
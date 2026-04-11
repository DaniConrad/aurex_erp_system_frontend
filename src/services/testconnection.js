import api from "./api";

const backendConfirm = async () => {
  try {
    const response = await api.get('/');
    console.log(response);
    
    return response.data;
  } catch (error) {
    console.error('Error confirming backend:', error);
    throw error;
  }
};

export default backendConfirm;
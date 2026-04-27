import api from './api';

const tourService = {
  // Obtener todos los tours
  getAllTours: async () => {
    try {
      const response = await api.get('/tours');
      return response.data;
    } catch (error) {
      console.error('Error al obtener los tours:', error);
      throw error;
    }
  },

  // Obtener un tour por ID
  getTourById: async (id) => {
    try {
      const response = await api.get(`/tours/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error al obtener el tour con ID ${id}:`, error);
      throw error;
    }
  },

  // Crear una nueva reservación
  createBooking: async (bookingData) => {
    try {
      const response = await api.post('/reservaciones', bookingData);
      return response.data;
    } catch (error) {
      console.error('Error al crear la reservación:', error);
      throw error;
    }
  }
};

export default tourService;

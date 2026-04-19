import axios from 'axios';

export const fetchPhotos = async (page, limit = 4) => {
  try {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${page}&limit=${limit}`);
    return response.data;
  } catch (error) {
    console.error("Помилка завантаження фотографій:", error);
    return [];
  }
};
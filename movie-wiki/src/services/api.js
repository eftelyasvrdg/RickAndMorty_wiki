const BASE_URL = 'https://rickandmortyapi.com/api';

export const getCharacters = async (page = 1) => {
  try {
    const response = await fetch(`${BASE_URL}/character?page=${page}`);
    if (!response.ok) {
      throw new Error('Failed to fetch characters');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching characters:', error);
    throw error;
  }
};

export const getCharacterById = async (id) => {
  try {
    const response = await fetch(`${BASE_URL}/character/${id}`);
    if(!response.ok){
      throw new Error(`Failed to fetch character with id: ${id}`);
    } 
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Failed to fetch character with id: ${id}`, error);
    throw error;
  }
};

export const getEpisodes = async (page = 1) => {
  try {
    const response = await fetch(`${BASE_URL}/episode?page=${page}`);
    if(!response.ok){
        throw new Error(`Failed to fetch episodes in page: ${page}`);
    }
   const data = await response.json();
   return data;
  } catch (error) {
     console.error(`Failed to fetch episodes with page: ${page}`, error);
    throw error;
  }
};

export const getEpisodeById = async (id) => {
  try {
    const response = await fetch(`${BASE_URL}/episode/${id}`);
    if(!response.ok){
        throw new Error(`Failed to fetch episode with id: ${id}`);
    }
   const data = await response.json();
   return data;
  } catch (error) {
     console.error(`Failed to fetch episode with id: ${id}`, error);
    throw error;
  }
};

export const getLocations = async (page = 1) => {
 try {
    const response = await fetch(`${BASE_URL}/location?page=${page}`);
    if(!response.ok){
        throw new Error(`Failed to fetch locations in page: ${page}`);
    }
   const data = await response.json();
   return data;
  } catch (error) {
     console.error(`Failed to fetch locations in page: ${page}`, error);
    throw error;
  }
};

export const getLocationById = async (id) => {
try {
    const response = await fetch(`${BASE_URL}/location/${id}`);
    if(!response.ok){
        throw new Error(`Failed to fetch location with id: ${id}`);
    }
   const data = await response.json();
   return data;
  } catch (error) {
     console.error(`Failed to fetch location with id: ${id}`, error);
    throw error;
  }
};

export const searchCharacters = async (name) => {
  try {
    const response = await fetch(`${BASE_URL}/character?name=${name}`);
    if(!response.ok){
        throw new Error(`Failed to search characters with name: ${name}`);
    }
   const data = await response.json();
   return data;
  } catch (error) {
     console.error(`Failed to search characters with name: ${name}`, error);
    throw error;
  }
};

export const filterCharactersByStatus = async (status) => {
  try {
    const response = await fetch(`${BASE_URL}/character?status=${status}`);
    if(!response.ok){
        throw new Error(`Failed to filter characters with status: ${status}`);
    }
   const data = await response.json();
   return data;
  } catch (error) {
     console.error(`Failed to filter characters with status: ${status}`, error);
    throw error;
  }
};
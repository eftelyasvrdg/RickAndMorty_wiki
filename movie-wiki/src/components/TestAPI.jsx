import { useEffect } from 'react';
import * as api from '../services/api';

function TestAPI() {
  useEffect(() => {
    const testAPIs = async () => {
      try {
        console.log('🧪 Testing APIs...\n');

        // Test 1: Get Characters
        console.log('Test 1: Getting characters...');
        const characters = await api.getCharacters(1);
        console.log('✅ getCharacters:', characters);

        // Test 2: Get Character By ID
        console.log('\nTest 2: Getting character by ID...');
        const character = await api.getCharacterById(1);
        console.log('✅ getCharacterById:', character);

        // Test 3: Get Episodes
        console.log('\nTest 3: Getting episodes...');
        const episodes = await api.getEpisodes(1);
        console.log('✅ getEpisodes:', episodes);

        // Test 4: Get Episode By ID
        console.log('\nTest 4: Getting episode by ID...');
        const episode = await api.getEpisodeById(1);
        console.log('✅ getEpisodeById:', episode);

        // Test 5: Get Locations
        console.log('\nTest 5: Getting locations...');
        const locations = await api.getLocations(1);
        console.log('✅ getLocations:', locations);

        // Test 6: Get Location By ID
        console.log('\nTest 6: Getting location by ID...');
        const location = await api.getLocationById(1);
        console.log('✅ getLocationById:', location);

        // Test 7: Search Characters
        console.log('\nTest 7: Searching characters...');
        const searchResults = await api.searchCharacters('rick');
        console.log('✅ searchCharacters:', searchResults);

        // Test 8: Filter by Status
        console.log('\nTest 8: Filtering by status...');
        const filtered = await api.filterCharactersByStatus('alive');
        console.log('✅ filterCharactersByStatus:', filtered);

        console.log('\n🎉 All tests passed!');
      } catch (error) {
        console.error('❌ Test failed:', error);
      }
    };

    testAPIs();
  }, []);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>🧪 API Test Sayfası</h1>
      <ol>
        <li> <strong>terminali</strong> aç</li>
        <li><strong>Console</strong> sekmesine tıkla</li>
        <li>Test sonuçlarını izle</li>
      </ol>
    </div>
  );
}

export default TestAPI;
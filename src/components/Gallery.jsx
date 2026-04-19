import { useState, useEffect } from 'react';
import { fetchPhotos } from '../api/photosApi';
import { 
  Box, Button, Typography, CircularProgress, 
  Card, CardMedia, CardContent, Grid, Paper 
} from '@mui/material';

export default function Gallery() {
  const [page, setPage] = useState(() => {
    const savedPage = localStorage.getItem('galleryPage');
    return savedPage ? parseInt(savedPage, 10) : 1;
  });
  
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadPhotos = async () => {
      setLoading(true);
      const data = await fetchPhotos(page, 4);
      setPhotos(data);
      setLoading(false);
    };

    loadPhotos();
    localStorage.setItem('galleryPage', page);
  }, [page]);

  const handleNext = () => setPage((prev) => prev + 1);
  const handlePrev = () => setPage((prev) => (prev > 1 ? prev - 1 : 1));

  return (
    <Paper sx={{ p: 3, mt: 3 }}>
      <Typography variant="h5" gutterBottom>
        Галерея (Сторінка: {page})
      </Typography>

      <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
        <Button 
          variant="contained" 
          onClick={handlePrev} 
          disabled={page <= 1 || loading}
        >
          Попередні
        </Button>
        <Button 
          variant="contained" 
          onClick={handleNext} 
          disabled={loading}
        >
          Наступні
        </Button>
      </Box>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', p: 5 }}>
          <CircularProgress />
        </Box>
      ) : (
        <Grid container spacing={3}>
          {photos.map((photo) => (
            <Grid item xs={12} sm={6} md={3} key={photo.id}>
              <Card sx={{ height: '100%' }}>
                <CardMedia
                  component="img"
                  height="200"
                  image={photo.download_url}
                  alt={`Photo by ${photo.author}`}
                />
                <CardContent>
                  <Typography variant="body2" color="text.secondary">
                    Автор: {photo.author}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Paper>
  );
}
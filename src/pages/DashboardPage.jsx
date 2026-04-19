import { Typography, Box } from '@mui/material';
import Gallery from '../components/Gallery';

export default function DashboardPage() {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>Дашборд складу</Typography>
      <Typography>Тут буде загальна інфа</Typography>
      <Gallery />
    </Box>
  );
}
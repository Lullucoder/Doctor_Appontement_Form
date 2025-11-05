import { useState } from 'react';
import { Container, Typography, Divider, Grid, Box, Paper } from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import AppointmentForm from './components/AppointmentForm';
import AppointmentCard from './components/AppointmentCard';
import dayjs from 'dayjs';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
});

function App() {
  const [appointments, setAppointments] = useState([]);
  const [editingAppointment, setEditingAppointment] = useState(null);

  const handleAddAppointment = (appointment) => {
    setAppointments((prev) => [...prev, appointment]);
  };

  const handleUpdateAppointment = (updatedAppointment) => {
    setAppointments((prev) =>
      prev.map((apt) => (apt.id === updatedAppointment.id ? updatedAppointment : apt))
    );
    setEditingAppointment(null);
  };

  const handleEditAppointment = (appointment) => {
    // Convert date strings back to dayjs objects for the form
    const formattedAppointment = {
      ...appointment,
      appointmentDate: dayjs(appointment.appointmentDate),
      appointmentTime: dayjs(appointment.appointmentTime, 'HH:mm'),
    };
    setEditingAppointment(formattedAppointment);
    // Scroll to top to show the form
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteAppointment = (id) => {
    setAppointments((prev) => prev.filter((apt) => apt.id !== id));
  };

  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          minHeight: '100vh',
          bgcolor: '#f5f5f5',
          py: 4,
        }}
      >
        <Container maxWidth="lg">
          {/* Header */}
          <Paper elevation={2} sx={{ p: 3, mb: 4, bgcolor: 'primary.main', color: 'white' }}>
            <Typography variant="h3" component="h1" fontWeight="bold" align="center">
              🏥 Doctor Appointment System
            </Typography>
            <Typography variant="subtitle1" align="center" sx={{ mt: 1 }}>
              Book and manage your medical appointments easily
            </Typography>
          </Paper>

          {/* Appointment Form */}
          <Box sx={{ mb: 4 }}>
            <AppointmentForm
              onAddAppointment={handleAddAppointment}
              editingAppointment={editingAppointment}
              onUpdateAppointment={handleUpdateAppointment}
            />
          </Box>

          {/* Divider */}
          <Divider sx={{ my: 4 }}>
            <Typography variant="h5" color="text.secondary">
              Appointments ({appointments.length})
            </Typography>
          </Divider>

          {/* Appointments List */}
          {appointments.length === 0 ? (
            <Paper elevation={1} sx={{ p: 4, textAlign: 'center' }}>
              <Typography variant="h6" color="text.secondary">
                No appointments booked yet. Fill the form above to book your first appointment!
              </Typography>
            </Paper>
          ) : (
            <Grid container spacing={3}>
              {appointments.map((appointment) => (
                <Grid item xs={12} sm={6} md={4} key={appointment.id}>
                  <AppointmentCard
                    appointment={appointment}
                    onEdit={handleEditAppointment}
                    onDelete={handleDeleteAppointment}
                  />
                </Grid>
              ))}
            </Grid>
          )}
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;

import { useState } from 'react';
import {
  Card,
  CardHeader,
  CardContent,
  CardActions,
  Avatar,
  IconButton,
  Typography,
  Chip,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Grid,
} from '@mui/material';
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  Phone as PhoneIcon,
  Event as EventIcon,
  AccessTime as AccessTimeIcon,
  LocalHospital as LocalHospitalIcon,
} from '@mui/icons-material';

const AppointmentCard = ({ appointment, onEdit, onDelete }) => {
  const [openDialog, setOpenDialog] = useState(false);

  const handleDeleteClick = () => {
    setOpenDialog(true);
  };

  const handleConfirmDelete = () => {
    onDelete(appointment.id);
    setOpenDialog(false);
  };

  const handleCancelDelete = () => {
    setOpenDialog(false);
  };

  // Get initials from doctor name
  const getInitials = (name) => {
    const parts = name.split(' ');
    return parts
      .map((part) => part[0])
      .join('')
      .toUpperCase();
  };

  // Get color based on department
  const getDepartmentColor = (department) => {
    const colors = {
      Cardiology: '#e91e63',
      Dermatology: '#9c27b0',
      Pediatrics: '#2196f3',
      'General Medicine': '#4caf50',
    };
    return colors[department] || '#757575';
  };

  return (
    <>
      <Card elevation={3} sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <CardHeader
          avatar={
            <Avatar
              sx={{
                bgcolor: getDepartmentColor(appointment.department),
                width: 56,
                height: 56,
              }}
            >
              <LocalHospitalIcon />
            </Avatar>
          }
          title={
            <Typography variant="h6" fontWeight="bold">
              {appointment.doctor}
            </Typography>
          }
          subheader={
            <Typography variant="body2" color="text.secondary">
              {appointment.department}
            </Typography>
          }
        />

        <CardContent sx={{ flexGrow: 1 }}>
          <Grid container spacing={2}>
            {/* Date and Time */}
            <Grid item xs={12}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                <EventIcon color="action" fontSize="small" />
                <Typography variant="body1" fontWeight="medium">
                  {new Date(appointment.appointmentDate).toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <AccessTimeIcon color="action" fontSize="small" />
                <Typography variant="body1" fontWeight="medium">
                  {appointment.appointmentTime}
                </Typography>
              </Box>
            </Grid>

            {/* Patient Info */}
            <Grid item xs={12}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Patient
              </Typography>
              <Typography variant="body1" fontWeight="medium">
                {appointment.patientName}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                <PhoneIcon fontSize="small" color="action" />
                <Typography variant="body2">{appointment.phoneNumber}</Typography>
              </Box>
              {appointment.email && (
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                  {appointment.email}
                </Typography>
              )}
            </Grid>

            {/* Symptoms */}
            {appointment.symptoms && (
              <Grid item xs={12}>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Symptoms / Notes
                </Typography>
                <Typography variant="body2">{appointment.symptoms}</Typography>
              </Grid>
            )}

            {/* Chips */}
            <Grid item xs={12}>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mt: 1 }}>
                <Chip
                  label={appointment.visitType}
                  color={appointment.visitType === 'New' ? 'primary' : 'secondary'}
                  size="small"
                />
                <Chip
                  label={appointment.status}
                  color="success"
                  size="small"
                  variant="outlined"
                />
              </Box>
            </Grid>
          </Grid>
        </CardContent>

        <CardActions sx={{ justifyContent: 'flex-end', px: 2, pb: 2 }}>
          <IconButton
            size="small"
            color="primary"
            onClick={() => onEdit(appointment)}
            aria-label="edit"
          >
            <EditIcon />
          </IconButton>
          <IconButton
            size="small"
            color="error"
            onClick={handleDeleteClick}
            aria-label="delete"
          >
            <DeleteIcon />
          </IconButton>
        </CardActions>
      </Card>

      {/* Confirmation Dialog */}
      <Dialog
        open={openDialog}
        onClose={handleCancelDelete}
        aria-labelledby="alert-dialog-title"
      >
        <DialogTitle id="alert-dialog-title">Cancel Appointment?</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to cancel the appointment for{' '}
            <strong>{appointment.patientName}</strong> with{' '}
            <strong>{appointment.doctor}</strong> on{' '}
            <strong>
              {new Date(appointment.appointmentDate).toLocaleDateString()} at{' '}
              {appointment.appointmentTime}
            </strong>
            ?
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCancelDelete} color="primary">
            No, Keep It
          </Button>
          <Button onClick={handleConfirmDelete} color="error" variant="contained" autoFocus>
            Yes, Cancel
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default AppointmentCard;

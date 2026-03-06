import React, { useState, useEffect, useContext } from 'react';
import {
  Box,
  Container,
  Card,
  CardContent,
  Button,
  Typography,
  Grid,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import { sessionService } from '../services/api';
import { AuthContext } from '../services/AuthContext';

const SessionsPage = () => {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openSchedule, setOpenSchedule] = useState(false);
  const [formData, setFormData] = useState({
    skillMatchId: '',
    startTime: '',
    endTime: '',
    notes: '',
  });
  const { user } = useContext(AuthContext);

  useEffect(() => {
    fetchSessions();
  }, []);

  const fetchSessions = async () => {
    try {
      const response = await sessionService.getUserSessions();
      setSessions(response.data.data || []);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching sessions:', error);
      setLoading(false);
    }
  };

  const handleScheduleSession = async () => {
    try {
      await sessionService.createSession(formData);
      setOpenSchedule(false);
      setFormData({ skillMatchId: '', startTime: '', endTime: '', notes: '' });
      fetchSessions();
    } catch (error) {
      console.error('Error scheduling session:', error);
    }
  };

  if (loading) return <Typography>Loading...</Typography>;

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h3" sx={{ fontWeight: 'bold' }}>
          Learning Sessions
        </Typography>
        <Button
          variant="contained"
          onClick={() => setOpenSchedule(true)}
          sx={{ backgroundColor: '#667eea' }}
        >
          Schedule Session
        </Button>
      </Box>

      <Grid container spacing={2}>
        {sessions.length > 0 ? (
          sessions.map((session) => (
            <Grid item xs={12} sm={6} md={4} key={session._id}>
              <Card>
                <CardContent>
                  <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                    {session.skill}
                  </Typography>
                  <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>
                    {session.status}
                  </Typography>
                  <Typography variant="body2" sx={{ mt: 2 }}>
                    Start: {new Date(session.startTime).toLocaleString()}
                  </Typography>
                  <Typography variant="body2">
                    End: {new Date(session.endTime).toLocaleString()}
                  </Typography>
                  {session.notes && (
                    <Typography variant="body2" sx={{ mt: 2, fontStyle: 'italic' }}>
                      Notes: {session.notes}
                    </Typography>
                  )}
                </CardContent>
              </Card>
            </Grid>
          ))
        ) : (
          <Typography>No sessions scheduled yet</Typography>
        )}
      </Grid>

      <Dialog open={openSchedule} onClose={() => setOpenSchedule(false)}>
        <DialogTitle>Schedule a Learning Session</DialogTitle>
        <DialogContent sx={{ minWidth: 400 }}>
          <TextField
            label="Start Time"
            type="datetime-local"
            value={formData.startTime}
            onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
            fullWidth
            margin="normal"
            InputLabelProps={{ shrink: true }}
          />
          <TextField
            label="End Time"
            type="datetime-local"
            value={formData.endTime}
            onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
            fullWidth
            margin="normal"
            InputLabelProps={{ shrink: true }}
          />
          <TextField
            label="Notes (optional)"
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            fullWidth
            multiline
            rows={2}
            margin="normal"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenSchedule(false)}>Cancel</Button>
          <Button onClick={handleScheduleSession} variant="contained" sx={{ backgroundColor: '#667eea' }}>
            Schedule
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default SessionsPage;

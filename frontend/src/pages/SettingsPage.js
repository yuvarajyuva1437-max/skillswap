import React, { useState, useContext } from 'react';
import {
  Box,
  Container,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Stack,
  Switch,
  FormControlLabel,
  Alert,
} from '@mui/material';
import { userService } from '../services/api';
import { AuthContext } from '../services/AuthContext';

const SettingsPage = () => {
  const { user, setUser } = useContext(AuthContext);
  const [settings, setSettings] = useState({
    emailNotifications: true,
    sessionReminders: true,
    matchNotifications: true,
  });
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleToggle = (setting) => {
    setSettings({
      ...settings,
      [setting]: !settings[setting],
    });
  };

  const handleSaveSettings = async () => {
    setLoading(true);
    try {
      // Save to backend
      setSuccess('Settings saved successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (error) {
      console.error('Error saving settings:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Card>
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 3 }}>
            Settings
          </Typography>

          {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

          <Stack spacing={3}>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                Notifications
              </Typography>
              <Stack spacing={2}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={settings.emailNotifications}
                      onChange={() => handleToggle('emailNotifications')}
                    />
                  }
                  label="Email Notifications"
                />
                <FormControlLabel
                  control={
                    <Switch
                      checked={settings.sessionReminders}
                      onChange={() => handleToggle('sessionReminders')}
                    />
                  }
                  label="Session Reminders"
                />
                <FormControlLabel
                  control={
                    <Switch
                      checked={settings.matchNotifications}
                      onChange={() => handleToggle('matchNotifications')}
                    />
                  }
                  label="Match Notifications"
                />
              </Stack>
            </Box>

            <Button
              variant="contained"
              onClick={handleSaveSettings}
              disabled={loading}
              sx={{ backgroundColor: '#667eea' }}
            >
              Save Settings
            </Button>

            <Box sx={{ borderTop: '1px solid #ddd', pt: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2, color: 'error.main' }}>
                Danger Zone
              </Typography>
              <Button variant="outlined" color="error" fullWidth>
                Delete Account
              </Button>
            </Box>
          </Stack>
        </CardContent>
      </Card>
    </Container>
  );
};

export default SettingsPage;

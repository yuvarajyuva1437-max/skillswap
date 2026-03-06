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
  Chip,
  Alert,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { userService } from '../services/api';
import { AuthContext } from '../services/AuthContext';

const ProfileSetupPage = () => {
  const navigate = useNavigate();
  const { user, setUser } = useContext(AuthContext);
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  
  const [profileData, setProfileData] = useState({
    bio: '',
    profilePicture: 'https://via.placeholder.com/150',
    skillsToTeach: [],
    skillsToLearn: [],
    overallExperienceLevel: 'beginner',
  });

  const [newSkillTeach, setNewSkillTeach] = useState({
    skillName: '',
    experienceLevel: 'intermediate',
    description: '',
  });

  const [newSkillLearn, setNewSkillLearn] = useState({
    skillName: '',
    priority: 'medium',
  });

  const handleAddSkillTeach = () => {
    if (newSkillTeach.skillName.trim()) {
      setProfileData({
        ...profileData,
        skillsToTeach: [...profileData.skillsToTeach, newSkillTeach],
      });
      setNewSkillTeach({ skillName: '', experienceLevel: 'intermediate', description: '' });
    }
  };

  const handleAddSkillLearn = () => {
    if (newSkillLearn.skillName.trim()) {
      setProfileData({
        ...profileData,
        skillsToLearn: [...profileData.skillsToLearn, newSkillLearn],
      });
      setNewSkillLearn({ skillName: '', priority: 'medium' });
    }
  };

  const handleRemoveSkillTeach = (index) => {
    setProfileData({
      ...profileData,
      skillsToTeach: profileData.skillsToTeach.filter((_, i) => i !== index),
    });
  };

  const handleRemoveSkillLearn = (index) => {
    setProfileData({
      ...profileData,
      skillsToLearn: profileData.skillsToLearn.filter((_, i) => i !== index),
    });
  };

  const handleSaveProfile = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await userService.updateUser(user.id, profileData);
      setSuccess('Profile updated successfully!');
      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', background: '#f5f5f5', py: 4 }}>
      <Container maxWidth="sm">
        <Card>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 3 }}>
              Complete Your Profile
            </Typography>

            {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            {step === 1 && (
              <Stack spacing={3}>
                <TextField
                  label="Bio"
                  multiline
                  rows={4}
                  value={profileData.bio}
                  onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                  placeholder="Tell us about yourself..."
                  fullWidth
                />

                <TextField
                  select
                  label="Experience Level"
                  value={profileData.overallExperienceLevel}
                  onChange={(e) => setProfileData({ ...profileData, overallExperienceLevel: e.target.value })}
                  fullWidth
                  SelectProps={{ native: true }}
                >
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </TextField>

                <Button
                  variant="contained"
                  onClick={() => setStep(2)}
                  fullWidth
                  sx={{ backgroundColor: '#667eea' }}
                >
                  Next
                </Button>
              </Stack>
            )}

            {step === 2 && (
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                  Skills You Can Teach
                </Typography>

                <TextField
                  label="Skill Name"
                  value={newSkillTeach.skillName}
                  onChange={(e) => setNewSkillTeach({ ...newSkillTeach, skillName: e.target.value })}
                  fullWidth
                />

                <TextField
                  select
                  label="Experience Level"
                  value={newSkillTeach.experienceLevel}
                  onChange={(e) => setNewSkillTeach({ ...newSkillTeach, experienceLevel: e.target.value })}
                  fullWidth
                  SelectProps={{ native: true }}
                >
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                  <option value="expert">Expert</option>
                </TextField>

                <TextField
                  label="Description"
                  value={newSkillTeach.description}
                  onChange={(e) => setNewSkillTeach({ ...newSkillTeach, description: e.target.value })}
                  fullWidth
                />

                <Button variant="outlined" onClick={handleAddSkillTeach} fullWidth>
                  Add Skill
                </Button>

                <Box>
                  {profileData.skillsToTeach.map((skill, idx) => (
                    <Chip
                      key={idx}
                      label={`${skill.skillName} (${skill.experienceLevel})`}
                      onDelete={() => handleRemoveSkillTeach(idx)}
                      sx={{ mr: 1, mb: 1 }}
                    />
                  ))}
                </Box>

                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Button variant="outlined" onClick={() => setStep(1)} flex="1">
                    Back
                  </Button>
                  <Button
                    variant="contained"
                    onClick={() => setStep(3)}
                    flex="1"
                    sx={{ backgroundColor: '#667eea' }}
                  >
                    Next
                  </Button>
                </Box>
              </Stack>
            )}

            {step === 3 && (
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                  Skills You Want to Learn
                </Typography>

                <TextField
                  label="Skill Name"
                  value={newSkillLearn.skillName}
                  onChange={(e) => setNewSkillLearn({ ...newSkillLearn, skillName: e.target.value })}
                  fullWidth
                />

                <TextField
                  select
                  label="Priority"
                  value={newSkillLearn.priority}
                  onChange={(e) => setNewSkillLearn({ ...newSkillLearn, priority: e.target.value })}
                  fullWidth
                  SelectProps={{ native: true }}
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </TextField>

                <Button variant="outlined" onClick={handleAddSkillLearn} fullWidth>
                  Add Skill
                </Button>

                <Box>
                  {profileData.skillsToLearn.map((skill, idx) => (
                    <Chip
                      key={idx}
                      label={`${skill.skillName} (${skill.priority})`}
                      onDelete={() => handleRemoveSkillLearn(idx)}
                      sx={{ mr: 1, mb: 1 }}
                      color="secondary"
                    />
                  ))}
                </Box>

                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Button variant="outlined" onClick={() => setStep(2)} flex="1">
                    Back
                  </Button>
                  <Button
                    variant="contained"
                    onClick={handleSaveProfile}
                    disabled={loading}
                    flex="1"
                    sx={{ backgroundColor: '#667eea' }}
                  >
                    {loading ? 'Saving...' : 'Complete Profile'}
                  </Button>
                </Box>
              </Stack>
            )}
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
};

export default ProfileSetupPage;

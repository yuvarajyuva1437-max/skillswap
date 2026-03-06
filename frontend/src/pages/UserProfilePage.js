import React, { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import {
  Box,
  Container,
  Card,
  CardContent,
  Typography,
  Chip,
  Button,
  TextField,
  Avatar,
  Stack,
  Rating,
} from '@mui/material';
import { userService } from '../services/api';
import { AuthContext } from '../services/AuthContext';

const UserProfilePage = () => {
  const { userId } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({});
  const { user: currentUser } = useContext(AuthContext);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await userService.getUserById(userId);
        setUser(response.data.data);
        setEditData(response.data.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching user:', error);
        setLoading(false);
      }
    };
    fetchUser();
  }, [userId]);

  const handleSaveProfile = async () => {
    try {
      await userService.updateUser(userId, editData);
      setUser(editData);
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  if (loading) return <Typography>Loading...</Typography>;

  if (!user) return <Typography>User not found</Typography>;

  const isOwnProfile = currentUser?.id === userId;

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Stack direction="row" spacing={3} sx={{ mb: 3 }}>
            <Avatar
              src={user.profilePicture}
              sx={{ width: 100, height: 100 }}
            />
            <Box flex={1}>
              <Stack direction="row" justifyContent="space-between" alignItems="start">
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    {user.name}
                  </Typography>
                  <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                    <Rating value={user.rating.average} readOnly />
                    <Typography variant="body2">
                      ({user.rating.count} reviews)
                    </Typography>
                  </Stack>
                </Box>
                {isOwnProfile && (
                  <Button
                    variant="outlined"
                    onClick={() => setIsEditing(!isEditing)}
                  >
                    {isEditing ? 'Cancel' : 'Edit'}
                  </Button>
                )}
              </Stack>

              {isEditing ? (
                <TextField
                  fullWidth
                  multiline
                  rows={2}
                  value={editData.bio || ''}
                  onChange={(e) => setEditData({ ...editData, bio: e.target.value })}
                  sx={{ mt: 2 }}
                  placeholder="Tell us about yourself"
                />
              ) : (
                <Typography sx={{ mt: 2, color: 'text.secondary' }}>
                  {user.bio}
                </Typography>
              )}
            </Box>
          </Stack>

          <Typography variant="h6" sx={{ mt: 3, fontWeight: 'bold' }}>
            Skills to Teach
          </Typography>
          <Stack direction="row" spacing={1} sx={{ mt: 1, flexWrap: 'wrap' }}>
            {user.skillsToTeach?.map((skill, idx) => (
              <Chip
                key={idx}
                label={`${skill.skillName} (${skill.experienceLevel})`}
                color="primary"
                variant="outlined"
              />
            ))}
          </Stack>

          <Typography variant="h6" sx={{ mt: 3, fontWeight: 'bold' }}>
            Skills to Learn
          </Typography>
          <Stack direction="row" spacing={1} sx={{ mt: 1, flexWrap: 'wrap' }}>
            {user.skillsToLearn?.map((skill, idx) => (
              <Chip
                key={idx}
                label={skill.skillName}
                color="secondary"
                variant="outlined"
              />
            ))}
          </Stack>

          {isEditing && isOwnProfile && (
            <Button
              variant="contained"
              onClick={handleSaveProfile}
              sx={{ mt: 3 }}
            >
              Save Profile
            </Button>
          )}
        </CardContent>
      </Card>
    </Container>
  );
};

export default UserProfilePage;

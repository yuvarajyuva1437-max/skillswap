import React, { useState, useEffect, useContext } from 'react';
import {
  Box,
  Container,
  Card,
  CardContent,
  Typography,
  Grid,
  Button,
  Avatar,
  Stack,
  Rating,
  Tab,
  Tabs,
  Alert,
  LinearProgress,
} from '@mui/material';
import { matchService, userService } from '../services/api';
import { AuthContext } from '../services/AuthContext';

const DashboardPage = () => {
  const [recommendations, setRecommendations] = useState([]);
  const [requests, setRequests] = useState(null);
  const [selectedTab, setSelectedTab] = useState(0);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (user?.id) {
          const [recsRes, reqsRes] = await Promise.all([
            matchService.getRecommendations(user.id),
            matchService.getUserRequests(),
          ]);
          setRecommendations(recsRes.data.data || []);
          setRequests(reqsRes.data.data || []);
        }
        setLoading(false);
      } catch (error) {
        console.error('Error fetching data:', error);
        setLoading(false);
      }
    };
    fetchData();
  }, [user]);

  const handleSendRequest = async (recipientId, skillTaught, skillLearned) => {
    try {
      await matchService.sendSkillRequest({
        recipientId,
        skillBeingTaught: skillTaught,
        skillBeingLearned: skillLearned,
        message: 'I would love to exchange skills with you!',
      });
      setMessage('Request sent successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Failed to send request');
    }
  };

  const handleRespondToRequest = async (requestId, status) => {
    try {
      await matchService.respondToRequest(requestId, { status });
      // Refresh requests
      const reqsRes = await matchService.getUserRequests();
      setRequests(reqsRes.data.data);
      setMessage(`Request ${status}!`);
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Failed to respond to request');
    }
  };

  if (loading) return <Typography>Loading...</Typography>;

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 4 }}>
        Welcome back, {user?.name}!
      </Typography>

      {message && <Alert severity="success" sx={{ mb: 2 }}>{message}</Alert>}

      <Tabs value={selectedTab} onChange={(e, val) => setSelectedTab(val)} sx={{ mb: 3 }}>
        <Tab label="Recommended Matches" />
        <Tab label="Skill Requests" />
      </Tabs>

      {selectedTab === 0 && (
        <Box>
          <Typography variant="h5" sx={{ mb: 2, fontWeight: 'bold' }}>
            Recommended Skill Exchange Partners
          </Typography>
          <Grid container spacing={2}>
            {recommendations.length > 0 ? (
              recommendations.map((match, idx) => (
                <Grid item xs={12} sm={6} md={4} key={idx}>
                  <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                    <CardContent>
                      <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
                        <Avatar src={match.user.profilePicture} />
                        <Box>
                          <Typography variant="h6">
                            {match.user.name}
                          </Typography>
                          <Rating value={match.user.rating.average} readOnly size="small" />
                        </Box>
                      </Stack>

                      <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
                        {match.user.bio}
                      </Typography>

                      <Box sx={{ mb: 2 }}>
                        <Typography variant="caption" color="textSecondary">
                          Teaching skill: {match.skill}
                        </Typography>
                        <LinearProgress
                          variant="determinate"
                          value={match.compatibility}
                          sx={{ mt: 1 }}
                        />
                        <Typography variant="caption">
                          {Math.round(match.compatibility)}% match
                        </Typography>
                      </Box>

                      <Button
                        variant="contained"
                        fullWidth
                        onClick={() => handleSendRequest(match.user._id, match.skill, match.skill)}
                        sx={{ backgroundColor: '#667eea' }}
                      >
                        Send Request
                      </Button>
                    </CardContent>
                  </Card>
                </Grid>
              ))
            ) : (
              <Typography>No recommendations at this time. Complete your profile!</Typography>
            )}
          </Grid>
        </Box>
      )}

      {selectedTab === 1 && (
        <Box>
          <Typography variant="h5" sx={{ mb: 2, fontWeight: 'bold' }}>
            Incoming Requests
          </Typography>
          <Grid container spacing={2} sx={{ mb: 4 }}>
            {requests?.received?.length > 0 ? (
              requests.received.map((req) => (
                <Grid item xs={12} sm={6} md={4} key={req._id}>
                  <Card>
                    <CardContent>
                      <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
                        <Avatar src={req.requester.profilePicture} />
                        <Box>
                          <Typography variant="h6">{req.requester.name}</Typography>
                          <Typography variant="body2" color="textSecondary">
                            {req.status}
                          </Typography>
                        </Box>
                      </Stack>

                      <Typography variant="body2" sx={{ mb: 2 }}>
                        Wants to teach: {req.skillBeingTaught.skillName}
                      </Typography>

                      {req.status === 'pending' && (
                        <Stack direction="row" spacing={1}>
                          <Button
                            variant="contained"
                            size="small"
                            onClick={() => handleRespondToRequest(req._id, 'accepted')}
                            sx={{ flex: 1, backgroundColor: '#667eea' }}
                          >
                            Accept
                          </Button>
                          <Button
                            variant="outlined"
                            size="small"
                            onClick={() => handleRespondToRequest(req._id, 'rejected')}
                            sx={{ flex: 1 }}
                          >
                            Reject
                          </Button>
                        </Stack>
                      )}
                    </CardContent>
                  </Card>
                </Grid>
              ))
            ) : (
              <Typography>No incoming requests yet</Typography>
            )}
          </Grid>

          <Typography variant="h5" sx={{ mb: 2, fontWeight: 'bold', mt: 4 }}>
            Sent Requests
          </Typography>
          <Grid container spacing={2}>
            {requests?.sent?.length > 0 ? (
              requests.sent.map((req) => (
                <Grid item xs={12} sm={6} md={4} key={req._id}>
                  <Card>
                    <CardContent>
                      <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
                        <Avatar src={req.recipient.profilePicture} />
                        <Box>
                          <Typography variant="h6">{req.recipient.name}</Typography>
                          <Typography variant="body2" color="textSecondary">
                            {req.status}
                          </Typography>
                        </Box>
                      </Stack>

                      <Typography variant="body2">
                        Wants to learn: {req.skillBeingLearned}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))
            ) : (
              <Typography>No sent requests yet</Typography>
            )}
          </Grid>
        </Box>
      )}
    </Container>
  );
};

export default DashboardPage;

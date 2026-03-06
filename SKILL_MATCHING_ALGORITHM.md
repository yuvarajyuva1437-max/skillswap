# SkillSwap AI - Skill Matching Algorithm

## Overview

The skill matching algorithm is designed to find the most compatible skill exchange partners for users. It calculates a compatibility score between users based on several factors.

## Algorithm Details

### Compatibility Score Calculation

The algorithm returns a score between 0-100 representing how well two users' skills complement each other.

```
Total Score = Base Match Score + Experience Bonus + Priority Bonus
Max Score = 100
```

### Components

#### 1. Base Match Score (40 points)
- **Condition**: User A teaches a skill that User B wants to learn
- **Points**: 40 (if condition is met)
- This is the foundation - without this match, there's no compatibility

#### 2. Experience Bonus (5-20 points)
Based on the teacher's expertise level in the skill they're teaching:
- **Expert**: +20 points
- **Advanced**: +15 points
- **Intermediate**: +10 points
- **Beginner**: +5 points

This incentivizes learning from more experienced users.

#### 3. Priority Bonus (5-25 points)
Based on how important the learner considers the skill:
- **High Priority**: +25 points
- **Medium Priority**: +15 points
- **Low Priority**: +5 points

This prioritizes matches where both parties have strong interest.

### Example Calculations

**Example 1: Strong Match**
```
Teacher: Alice
- Teaches: Python (Expert level)
- Wants to learn: Web Design

Learner: Bob
- Teaches: Web Design (Advanced level)
- Wants to learn: Python (High priority)

Calculation:
- Base Match: 40 (Alice teaches Python, Bob wants Python)
- Experience Bonus: 20 (Alice is expert in Python)
- Priority Bonus: 25 (Bob has high priority for Python)
- Total: 40 + 20 + 25 = 85 ✅ Excellent match!
```

**Example 2: Moderate Match**
```
Teacher: Charlie
- Teaches: JavaScript (Intermediate level)
- Wants to learn: Data Science

Learner: Diana
- Teaches: Data Science (Beginner level)
- Wants to learn: JavaScript (Medium priority)

Calculation:
- Base Match: 40
- Experience Bonus: 10 (Intermediate level)
- Priority Bonus: 15 (Medium priority)
- Total: 40 + 10 + 15 = 65 ✓ Good match
```

**Example 3: No Match**
```
Teacher: Eve
- Teaches: Photography
- Wants to learn: Music

Learner: Frank
- Teaches: Music
- Wants to learn: Cooking (NOT Photography)

Calculation:
- Base Match: 0 (Eve doesn't teach what Frank wants)
- Experience Bonus: 0
- Priority Bonus: 0
- Total: 0 ❌ No compatibility
```

## Implementation

### Code Location
File: [backend/src/controllers/matchController.js](./backend/src/controllers/matchController.js)

Function: `calculateCompatibility(user1, user2, skillTaught, skillLearned)`

### Database Models
- **User Model**: Contains `skillsToTeach` and `skillsToLearn` arrays
- **SkillMatch Model**: Stores request data with `compatibilityScore` field

## Features

### Recommendations Endpoint
**GET** `/api/matches/recommendations/:userId`

Returns:
- Top 10 most compatible matches
- Sorted by compatibility score (highest first)
- Includes user profiles and compatibility scores

### Matching Flow

1. User completes profile with:
   - Skills they can teach (+ experience level)
   - Skills they want to learn (+ priority)

2. User views dashboard
   - System queries for teachers of skills they want
   - Calculates compatibility for each potential match
   - Displays top recommendations

3. User sends request
   - Compatibility score is stored with request
   - Other user receives notification
   - Can accept, reject, or browse profile

4. Mutual Match
   - If both users accept, they can:
     - Message each other
     - Schedule sessions
     - Rate each other after session

## Optimization Opportunities

### Current Implementation
- Real-time calculation on request
- Simple scoring system
- Direct skill name matching

### Future Enhancements

1. **Machine Learning**
   - Learn from acceptance/rejection patterns
   - Predict user preferences
   - Personalize recommendations

2. **Advanced Matching**
   - Time zone compatibility
   - Learning style matching
   - Availability alignment
   - Distance-based matching (if location is added)

3. **Performance**
   - Cache compatibility scores
   - Pre-calculate recommendations
   - Batch processing for large user bases

4. **Scoring Refinement**
   - Add user success rate
   - Factor in review ratings
   - Consider skill progression paths
   - Multiple skill chains

## Testing the Algorithm

### Manual Testing
1. Create several test users with different skills
2. View recommendations for each user
3. Verify scores are calculated correctly
4. Send/accept requests and track success

### Example Test Case
```
Create 3 test users:
1. Alice
   - Teaches: [Python (Expert), JavaScript (Advanced)]
   - Wants: [React (High), Data Science (Medium)]

2. Bob
   - Teaches: [React (Advanced), Web Design (Intermediate)]
   - Wants: [Python (High), JavaScript (Medium)]

3. Charlie
   - Teaches: [Data Science (Intermediate)]
   - Wants: [Python (Low), React (High)]

Expected Recommendations:
- Alice → Bob: High score (both teach/want each other's skills)
- Alice → Charlie: Low score (Charlie wants Python but wrong priority)
- Bob → Alice: High score (mutual compatibility)
```

## Statistics

### Metrics to Track
- Average compatibility score
- Success rate of accepted matches
- Session completion rate
- User satisfaction with matches
- Skill gap coverage

These metrics can help refine the algorithm over time.

## Algorithm Future Development

The current MVP uses a simple linear scoring system. As SkillSwap grows, consider:

1. **Collaborative Filtering**
   - Match users with similar taste to others who match with them

2. **Content-Based Filtering**
   - Match based on skill prerequisites and progression

3. **Hybrid Approach**
   - Combine multiple algorithms for better accuracy

4. **Feedback Loop**
   - Use ratings and completion data to improve future matches

---

**Current Version**: MVP 1.0
**Last Updated**: March 2024

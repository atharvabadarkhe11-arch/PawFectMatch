// File: src/lib/utils/authUtils.js
import User from '../models/User'; 
import dbConnect from './db'; 
import bcrypt from 'bcrypt';

export const authService = {
  
  async loginUser(email, password) {
    await dbConnect();
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      throw new Error('Invalid credentials.');
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new Error('Invalid credentials.');
    }
    const userObject = user.toObject();
    delete userObject.password;
    return { user: userObject, userId: user._id.toString() }; 
  },
};

/**
 * Retrieves the authenticated user object using a passed sessionId string.
 * This function no longer calls cookies() internally.
 */
export const getAuthenticatedUser = async (sessionId) => { 
    try {
        await dbConnect();
        
        // Check for session ID provided by the route handler
        if (!sessionId) {
            return null;
        }
        
        const user = await User.findById(sessionId); 

        if (!user) {
            return null;
        }

        const userObject = user.toObject();
        delete userObject.password;
        
        return userObject;

    } catch (error) {
        console.error("AUTH_UTIL ERROR:", error.message || String(error));
        return null;
    }
};

const userRepository = require('../repositories/user.repository');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

class AuthService {
    async register(userData) {
        const existingEmail = await userRepository.findByEmail(userData.email);
        if (existingEmail) {
            throw new Error('Email has been used');
        }
        const existingUsername = await userRepository.findByUsername(userData.username);
        if (existingUsername) {
            throw new Error('Username has been used');
        }

        const hashedPassword = await bcrypt.hash(userData.password, 10);

        const user = await userRepository.create({ ...userData, password: hashedPassword, status: 1, role: 1 });

        const userResponse = user.toJSON();
        delete userResponse.password;

        return userResponse;
    }

    async login(userData) {
        const user = await userRepository.findByEmail(userData.email);
        if (!user) {
            throw new Error('Invalid credentials');
        }

        const isPasswordValid = await bcrypt.compare(userData.password, user.password);
        if (!isPasswordValid) {
            throw new Error('Invalid credentials');
        }
        const accessToken = jwt.sign(
            {
                id: user.id,
                username: user.username,
                email: user.email,
                name: user.name
            },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        const refreshToken = jwt.sign(
            { id: user.id },
            process.env.REFRESH_TOKEN_SECRET,
            { expiresIn: '7d' }
        );

        const userResponse = user.toJSON();
        delete userResponse.password;

        return {
            user: userResponse,
            refreshToken,
            accessToken
        };
    }

    async logout(refreshToken) {
        if (!refreshToken) {
            throw new Error('Refresh token is required');
        }

        try {
            jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);

            return {
                success: true,
                message: 'Logged out successfully'
            };
        } catch (error) {
            throw new Error('Invalid refresh token');
        }
    }

    async refreshToken(refreshToken) {
        if (!refreshToken) {
            throw new Error('Refresh token is required');
        }
        try {
            const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);

            const user = await userRepository.findById(decoded.id);

            if (!user) {
                throw { status: 404, message: 'User not found' };
            }

            const newAccessToken = jwt.sign(
                {
                    id: user.id,
                    username: user.username,
                    email: user.email,
                    name: user.name
                },
                process.env.JWT_SECRET,
                { expiresIn: '1h' }
            );

            return newAccessToken;
        } catch (err) {
            console.error('Refresh token error:', err);
            throw { status: 403, message: 'Invalid refresh token' };
        }
    }

    // async getUserProfile(userId) {
    //     const user = await userRepository.findById(userId);
    //     if (!user) {
    //         throw new Error('Người dùng không tồn tại');
    //     }

    //     // Loại bỏ mật khẩu trước khi trả về
    //     const userResponse = user.toJSON();
    //     delete userResponse.password;

    //     return userResponse;
    // }

    // async updateUserProfile(userId, userData) {
    //     // Không cho phép cập nhật email và username
    //     delete userData.email;
    //     delete userData.username;
    //     delete userData.role;

    //     // Nếu có cập nhật mật khẩu, mã hóa mật khẩu
    //     if (userData.password) {
    //         const salt = await bcrypt.genSalt(10);
    //         userData.password = await bcrypt.hash(userData.password, salt);
    //     }

    //     const user = await userRepository.update(userId, userData);

    //     // Loại bỏ mật khẩu trước khi trả về
    //     const userResponse = user.toJSON();
    //     delete userResponse.password;

    //     return userResponse;
    // }
}

module.exports = new AuthService();

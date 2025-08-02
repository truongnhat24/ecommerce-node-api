const authService = require('../../services/auth.service');
const errorResponse = require('../../helpers/response.helper');
const jwt = require('jsonwebtoken');

const COOKIE_OPTIONS = {
	httpOnly: true,
	secure: process.env.NODE_ENV === 'production',
	sameSite: 'Strict'
};

module.exports = {
	register: async function (req, res) {
		try {
			const user = await authService.register(req.body);
			res.status(201).json({
				success: true,
				message: 'Successfully!',
				data: user
			});
		} catch (error) {
			errorResponse(res, error);
		}
	},

	login: async function (req, res) {
		try {
			const result = await authService.login(req.body);
			console.log(result)
			const { user, accessToken, refreshToken } = result;

			res.cookie('refreshToken', refreshToken, {
				...COOKIE_OPTIONS,
				maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
			});

			res.cookie('accessToken', accessToken, {
				...COOKIE_OPTIONS,
				maxAge: 60000 // 1 hour
				// maxAge: 60 * 60 * 1000 // 1 hour
			});

			res.json({
				success: true,
				message: "Login successful",
				data: {
					user,
					accessToken,
					refreshToken
				},
			});
		} catch (error) {
			errorResponse(res, error);
		}
	},

	getNewAccessToken: async (req, res) => {
		try {
			const refreshToken = req.body.refreshToken;
			if (!refreshToken) {
				return res.status(401).json({ 
					success: false,
					message: 'No refresh token provided' 
				});
			}

			const newToken = await authService.refreshToken(refreshToken);

			res.cookie('accessToken', newToken, {
				...COOKIE_OPTIONS,
				maxAge: 60000
				// maxAge: 60 * 60 * 1000
			});

			res.json({
				success: true,
				message: 'Token refreshed successfully',
				data: { accessToken: newToken }
			});
		} catch (error) {
			errorResponse(res, error);
		}
	},

	signout: async (req, res) => {
		try {
			const refreshToken = req.cookies.refreshToken;
			await authService.logout(refreshToken);

			res.clearCookie('accessToken', COOKIE_OPTIONS);
			res.clearCookie('refreshToken', COOKIE_OPTIONS);

			return res.json({
				success: true,
				message: 'Signed out successfully',
			});
		} catch (error) {
			errorResponse(res, error);
		}
	}
}
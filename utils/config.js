import dotenv from 'dotenv';
dotenv.config();

export const credentials = {
    username: process.env.App_USERNAME,
    password: process.env.PASSWORD,
    TestUrl: process.env.BASE_URL,
};




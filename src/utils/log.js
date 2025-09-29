import fs from 'fs-extra';
import path from 'path';
import { LOG_ROOT_PATH } from '.';


export const writeLogLine = (data = '', filename = 'unknown') => {
    try {
        const filePath = path.join(LOG_ROOT_PATH, `${filename}`);
        // console.log('[writeLogLine]', dirPath, filePath)
        if (!fs.existsSync(filePath)) {
            fs.writeFileSync(filePath, data + '\n');
        } else {
            fs.appendFileSync(filePath, data + '\n');
        }
    } catch (error) {
        console.error(error);
    }
};

export const tlog = (data) => {
    console.log({
        ...data,
        now: new Date().toUTCString()
    });
};

export const fileLog = (data = '', filename = 'traffic.log') => {
    const filePath = path.join(LOG_ROOT_PATH, filename);
    if (!fs.existsSync(filePath)) {
        fs.writeFileSync(filePath, '');
    }
    let logData = ''

    if (typeof data == 'string') {
        logData = data;
    } else {
        logData = JSON.stringify(data, null, 2);
    }

    fs.appendFileSync(filePath, logData);
    fs.appendFileSync(filePath, '\n\n');
}






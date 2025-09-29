
import fs from 'fs-extra';
import path from 'path';
import { Writable } from 'stream';
import { LOG_RESOURCE_PATH } from '.';


export const saveResourceFileStream = async (filename, response) => {

    const filePath = path.join(LOG_RESOURCE_PATH, filename);
    const fileStream = fs.createWriteStream(filePath);
    const reader = response.body.getReader();
    let receivedLength = 0;
    const writableStream = new Writable({
        write(chunk, encoding, callback) {
            fileStream.write(chunk);
            callback();
        }
    });

    async function readAndWrite() {
        const { done, value } = await reader.read();
        if (done) {
            fileStream.end();
            console.log(`Image saved to ${filePath}`);
            return true;
        }
        writableStream.write(value);
        receivedLength += value.length;

        // if (totalSize) {
        //     console.log(`Downloaded ${((receivedLength / totalSize) * 100).toFixed(2)}%`);
        // }

        return await readAndWrite();
    }

    const r = await readAndWrite();
    return r;

}
export const getResourceFile = (filename) => {
    const filePath = path.join(LOG_RESOURCE_PATH, filename);
    if (!fs.existsSync(filePath)) return null;
    const data = fs.readFileSync(filePath);
    return data;
}
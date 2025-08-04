import { render } from '@antv/gpt-vis-ssr';
import * as fs from 'fs/promises';

const main = async () => {
    const options = {
        type: 'line',
        data: [
            { time: 2018, value: 91.9 },
            { time: 2019, value: 99.1 },
            { time: 2020, value: 101.6 },
            { time: 2021, value: 114.4 },
            { time: 2022, value: 121 },
        ],
    };

    const vis = await render(options);

    const buffer = vis.toBuffer();

    await fs.writeFile('output.png', buffer);
    console.log('Image saved as output.png');
}

main();
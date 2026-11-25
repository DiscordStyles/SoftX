
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('bd-scss/lib/config').Config} */
export default {
    meta: {
        name: 'SoftX',
        author: 'Gibbu',
        version: '2.0.0',
        description: 'A soft and comfy feel for Discord.',
        source: 'https://github.com/DiscordStyles/SoftX',
        invite: 'ZHthyCw'
    },

    github: 'DiscordStyles',

    addons: [
        {
            target: 'src/addons/_radialglow.scss',
            name: 'RadialGlow'
        }
    ],

    // Keep the compiler's BetterDiscord output somewhere valid.
    betterdiscord: {
        themeFolder: path.join(projectRoot, '.dev', 'betterdiscord')
    },

    // Enable Vencord development output.
    vencord: {
        themeFolder: path.join(
            process.env.HOME,
            '.config',
            'Vencord',
            'themes'
        ),
        dev: true
    }
};

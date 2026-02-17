<template>
    <div 
        ref="chatContainer"
        class="w-fit p-2 h-[600px]
                flex flex-col gap-2
                    bg-transparent overflow-hidden"
    >
        <!-- class="bg-[#7ecfdc]/65 text-white
             flex flex-col items-start gap-y-1 rounded-2xl px-2 py-2
             animate-fade-in wrap-break-word" -->
        <div v-for="c in chats" :key="c.id" class="animate-slide-up flex flex-col gap-y-1">
            <!-- BADGE IMAGES -->
            <div class="relative z-30 px-2 inline-flex items-center gap-x-1 wrap-break-word">
                <span v-for="(b, i) in c.badges" :key="i" v-html="b" class="min-w-fit"></span>

                <!-- USERNAME -->
                <span class="font-semibold" :class="c.nameClass">
                    {{ c.user }}:
                </span>
            </div>

            <!-- MESSAGE -->
            <span 
                v-html="c.html" 
                class="relative -mt-3.5 w-fit min-w-[240px] max-w-[300px] bg-[#7ecfdc]/65 
                        px-4 py-2 flex items-start gap-y-1 rounded-2xl 
                            text-white animate-fade-in wrap-break-word"
            >
            </span>
        </div>
    </div>
</template>

<script setup lang="ts">
import tmi from 'tmi.js'

type ChatMsg = {
    id: number
    user: string
    html: string
    badges: string[]
    nameClass: string
}

const chats = ref<ChatMsg[]>([])

/* =======================
   BADGE IMAGE MAP
======================= */
const BADGE_IMAGES: Record<string, string> = {
    broadcaster:
        'https://static-cdn.jtvnw.net/badges/v1/5527c58c-fb7d-422d-b71b-f309dcb85cc1/2',
    moderator:
        'https://static-cdn.jtvnw.net/badges/v1/3267646d-33f0-4b17-b3df-f923a41db1d0/2',
    vip:
        'https://static-cdn.jtvnw.net/badges/v1/b817aba4-fad8-49e2-b88a-7cc744dfa6ec/2',
    subscriber:
        'https://static-cdn.jtvnw.net/badges/v1/0e6c1a38-98a9-4d8a-b8f4-8f6bbf5e09c2/2',
}

/* =======================
   EMOTE PARSER
======================= */
function parseEmotes(message: string, emotes: any): string {
    if (!emotes) return escapeHtml(message)

    const list: any[] = []

    for (const id in emotes) {
        emotes[id].forEach((pos: string) => {
            const [start, end] = pos.split('-').map(Number)
            list.push({ id, start, end })
        })
    }

    list.sort((a, b) => b.start - a.start)

    let result = message

    for (const e of list) {
        const img = `<img
      src="https://static-cdn.jtvnw.net/emoticons/v2/${e.id}/default/dark/1.0"
      class="inline-block w-6 h-6 mx-0.5 align-middle"
    />`

        result =
            result.slice(0, e.start) +
            img +
            result.slice(e.end + 1)
    }

    return result
}

/* =======================
   BADGE PARSER
======================= */
function parseBadges(badges: any) {
    const icons: string[] = []
    let nameClass = 'text-white'

    if (!badges) return { icons, nameClass }

    Object.keys(badges).forEach((key) => {
        const src = BADGE_IMAGES[key]
        if (src) {
            icons.push(
                `<img src="${src}" class="inline-block w-4 h-4 mr-1 align-middle" />`
            )
        }
    })

    if (badges.broadcaster) nameClass = 'text-white font-bold'
    else if (badges.moderator) nameClass = 'text-green-400'
    else if (badges.vip) nameClass = 'text-purple-400'
    else if (badges.subscriber) nameClass = 'text-cyan-400'

    return { icons, nameClass }
}

/* =======================
   ESCAPE HTML
======================= */
function escapeHtml(text: string): string {
    return text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
}

onMounted(() => {
    const client = new tmi.Client({
        channels: ['ReienOkami']
    })

    client.connect()

    client.on('message', (_, tags, message) => {
        const badgeData = parseBadges(tags.badges)

        chats.value.push({
            id: Date.now(),
            user: tags['display-name'] || 'Unknown',
            html: parseEmotes(message, tags.emotes),
            badges: badgeData.icons,
            nameClass: badgeData.nameClass
        })

        if (chats.value.length > 6) {
            chats.value.shift()
        }
    })
})
</script>

<style>
@keyframes fade-in {
    from {
        opacity: 0;
        transform: translateY(10px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes slide-up {
  from {
    transform: translateY(12px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.animate-slide-up {
  animation: slide-up 0.35s ease-out;
}


.animate-fade-in {
    animation: fade-in 0.5s ease;
}
</style>

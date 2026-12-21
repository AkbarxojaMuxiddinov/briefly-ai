const $ = selector => document.querySelector(selector)

const paths = {
    exit: 'M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5M9 12h12m-5-5 5 5-5 5',
    analyze: 'M13 4H6a3 3 0 0 0-3 3v11a3 3 0 0 0 3 3h11a3 3 0 0 0 3-3v-6M8 11h4M8 16h7M18 1l1.4 4L23 6.5l-3.6 1.4L18 12l-1.5-4.1L13 6.5 16.5 5Z',
    history: 'M3 11a9 9 0 1 1 2.5 7M3 5v6h6M12 7v5l3 2',
    chat: 'M21 14a4 4 0 0 1-4 4H9l-5.5 3A.4.4 0 0 1 3 20.5V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4ZM7.5 8.5h9M7.5 12.5h6',
    file: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zm0 0v6h6M8 12h8M8 16h6',
    clipboard: 'M9 5H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3M9 3h6v4H9Z',
    trash: 'M3 6h18M9 6V3h6v3M5 6l1 14a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-14M10 10v7m4-7v7',
    spark: 'M10 4C9 10 8 12 2 13c6 1 7 3 8 9 1-6 2-8 8-9-6-1-7-3-8-9ZM19 2v6m-3-3h6M20 17v4m-2-2h4',
    layers: 'M2 7l10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5',
    copy: 'M9 9h12v13H9zM5 16H3V2h12v3',
    arrow: 'M4 12h16m-7-7 7 7-7 7',
    left: 'M20 12H4m7-7-7 7 7 7',
    next: 'm9 6 6 6-6 6',
    search: 'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0ZM16 16l5 5',
    sort: 'M7 3v18l-4-4m4 4 4-4M17 21V3l4 4m-4-4-4 4',
    user: 'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0',
    lock: 'M7 10V7a5 5 0 0 1 10 0v3M6 10h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2ZM12 15v2',
    eye: 'M2 12Q12-4 22 12 12 28 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
    hide: 'M3 3l18 18M9 5q8-2 13 7l-3 4M6 7l-4 5q6 10 15 6M10 10a3 3 0 0 0 4 4',
    globe: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2Q3 12 12 22 21 12 12 2Z',
    bot: 'M12 8V4H9M6 8h12a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-6a3 3 0 0 1 3-3ZM8 13v2m8-2v2M1 13v3m22-3v3',
    pen: 'm15 5 4 4M4 20l4-1L21 6a2.83 2.83 0 0 0-4-4L4 15l-1 6Z',
    shop: 'M3 8h18l-1 14H4ZM8 10V6a4 4 0 0 1 8 0v4',
    mobile: 'M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2ZM11 18h2',
    tasks: 'M3 6l2 2 4-5m-6 13 2 2 4-5M12 6h9M12 16h9',
    question: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM9 9a3 3 0 1 1 5 2.2q-2 1-2 3M12 18h.01'
}

function icon(name) {
    return '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="' + paths[name] + '"/></svg>'
}

document.querySelectorAll('[data-icon]').forEach(el => el.insertAdjacentHTML('afterbegin', icon(el.dataset.icon)))

function drawWave() {
    const panel = $('.art-panel')
    const wave = document.createElement('div')
    wave.className = 'wave'
    wave.setAttribute('aria-hidden', 'true')
    const color = panel ? '#fff' : '#5086ff'
    let svg = '<svg viewBox="0 0 760 250" preserveAspectRatio="none" fill="none">'
    for (let n = 0; n < 48; n++) {
        const t = n / 47
        const path = 'M-20 ' + (82 + 55*t) +
            ' C170 ' + (30 + 160*t) + ' 250 ' + (255 - 235*t) + ' 438 ' + (101 + 34*t) +
            ' S660 ' + (-102 + 320*t) + ' 810 ' + (38 + 105*t)
        svg += '<path stroke="' + color + '" opacity="' + (.15 + t*.32) + '" stroke-width=".86" d="' + path + '"/>'
    }
    for (const [x,y,size] of [[370,60,1],[536,71,.55],[301,96,.45]]) {
        svg += '<g transform="translate(' + x + ' ' + y + ') scale(' + size + ')"><path class="glint" fill="' + color + '" d="M0-14Q1-1 13 0 1 1 0 14-1 1-13 0-1-1 0-14Z"/></g>'
    }
    wave.innerHTML = svg + '</svg>'
    const container = panel || document.body
    container.prepend(wave)
}

drawWave()

let timer
function notify(text) {
    const toast = $('.toast')
    toast.textContent = text
    toast.hidden = false
    clearTimeout(timer)
    timer = setTimeout(() => toast.hidden = true, 4200)
}

const sessionKey = 'briefly.account'
const draftKey = 'briefly.draft'
const account = JSON.parse(sessionStorage.getItem(sessionKey) || 'null')
const onHistory = Boolean($('#search'))
const onAuth = Boolean($('.auth-form'))
const historyLink = '/history/'
const loginLink = onHistory ? '/login/?next=history' : '/login/'
const destination = new URLSearchParams(location.search).get('next') === 'history' ? historyLink : '/'

function node(tag, text, className) {
    const element = document.createElement(tag)
    if (text) element.textContent = text
    if (className) element.className = className
    return element
}

function errorText(url, status, data) {
    if (status === 429) return tr('So‘rovlar ko‘payib ketdi. Birozdan keyin qayta urinib ko‘ring.')
    if (status >= 500) {
        return url === '/api/analyzer/' ? tr('AI hozir javob bermadi. Matn maydonda qoldi, qayta urinib ko‘ring.') : tr('Serverda xatolik yuz berdi. Keyinroq qayta urinib ko‘ring.')
    }
    if (url === '/api/login/') return tr('Foydalanuvchi nomi yoki parol noto‘g‘ri.')
    if (data?.username) {
        return /already exists/i.test(data.username[0]) ? tr('Bu nom band. Boshqa nom tanlang.') : tr('Nomda harflar, raqamlar va @ . + - _ belgilaridan foydalaning.')
    }
    if (data?.password) {
        const problem = data.password.join(' ')
        if (/numeric/i.test(problem)) return tr('Parol faqat raqamlardan iborat bo‘lmasin.')
        if (/short/i.test(problem)) return tr('Parol kamida 8 ta belgidan iborat bo‘lsin.')
        return tr('Bu parol juda oddiy. Murakkabroq parol tanlang.')
    }
    if (data?.message) return tr('Xabar 1 dan 5 000 tagacha belgidan iborat bo‘lsin.')
    return tr('So‘rov bajarilmadi. Qayta urinib ko‘ring.')
}

function toLogin() {
    if ($('#message')?.value.trim()) sessionStorage.setItem(draftKey, $('#message').value)
    sessionStorage.removeItem(sessionKey)
    location.replace(loginLink)
}

async function api(url, body, method = body ? 'POST' : 'GET') {
    const headers = {Accept: 'application/json'}
    if (body) headers['Content-Type'] = 'application/json'
    if (account) headers.Authorization = 'Token ' + account.token
    let response
    try {
        response = await fetch(url, {
            method,
            headers,
            body: body ? JSON.stringify(body) : undefined,
            cache: 'no-store',
            signal: AbortSignal.timeout(90000)
        })
    } catch (error) {
        if (error.name === 'TimeoutError') throw new Error(tr('Javob kechikdi. Qayta urinishdan oldin tarixni tekshiring.'))
        throw new Error(tr('Serverga ulanib bo‘lmadi. Ulanishni tekshirib, qayta urinib ko‘ring.'))
    }
    if (response.status === 204) return
    if (method === 'DELETE' && response.status === 404) return 'missing'
    if (response.status === 401 && account) {
        toLogin()
        throw new Error(tr('Qayta kiring.'))
    }
    const data = await response.json().catch(() => null)
    if (!response.ok || !data) throw new Error(errorText(url, response.status, data))
    return data
}

function setupAuth() {
    const notice = $('.notice')
    const form = $('.auth-form')
    const submit = form.querySelector('[type=submit]')
    const confirmation = $('#confirmation')
    if (destination === historyLink) $('.switch a').search = '?next=history'
    document.querySelectorAll('.reveal').forEach(button => {
        button.onclick = () => {
            const input = button.previousElementSibling
            const show = input.type === 'password'
            input.type = show ? 'text' : 'password'
            button.setAttribute('aria-label',show ? tr('Parolni yashirish') : tr('Parolni ko‘rsatish'))
            button.innerHTML = icon(show ? 'hide' : 'eye')
        }
    })
    form.oninput = () => notice.textContent = ''
    form.onsubmit = async event => {
        event.preventDefault()
        if (submit.disabled) return
        const username = $('#username').value.trim()
        const password = $('#password').value
        if (!username) {
            notice.textContent = tr('Foydalanuvchi nomini kiriting.')
            $('#username').focus()
            return
        }
        if (confirmation && confirmation.value !== password) {
            notice.textContent = tr('Parollar bir xil bo‘lishi kerak.')
            confirmation.focus()
            return
        }
        submit.disabled = true
        notice.textContent = tr('Tekshirilmoqda…')
        let created = false
        try {
            if (confirmation) {
                await api('/api/register/', {username, password})
                created = true
            }
            const {token} = await api('/api/login/', {username, password})
            if (!token) throw new Error(tr('Kirishda xato yuz berdi.'))
            sessionStorage.setItem(sessionKey, JSON.stringify({username, token}))
            location.replace(destination)
        } catch (error) {
            notice.textContent = created ? tr('Hisob yaratildi. «Kirish» orqali hisobingizga kiring.') : error.message
            submit.disabled = false
        }
    }
}

function setupHeader() {
    const current = onHistory ? 'history' : 'analyze'
    $('.main-nav [data-icon="' + current + '"]').setAttribute('aria-current','page')
    if (!account) return
    document.querySelectorAll('.account a').forEach(link => link.hidden = true)
    const identity = $('#identity')
    identity.textContent = account.username
    identity.title = account.username
    const profile = $('.profile')
    profile.hidden = false
    const names = account.username.split(/[._+@ -]+/).filter(Boolean)
    const initials = names.length > 1 ? names[0][0] + names[1][0] : account.username.slice(0, 2)
    $('#avatar').textContent = initials.toUpperCase()
    document.addEventListener('click', event => {
        if (!profile.contains(event.target)) profile.open = false
    })
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && profile.open) {
            profile.open = false
            profile.querySelector('summary').focus()
        }
    })
    profile.addEventListener('focusout', event => {
        if (event.relatedTarget && !profile.contains(event.relatedTarget)) profile.open = false
    })
    const logout = $('#logout')
    logout.onclick = async () => {
        logout.disabled = true
        try {
            await api('/api/logout/', {})
            sessionStorage.removeItem(sessionKey)
            sessionStorage.removeItem(draftKey)
            location.replace('/login/')
        } catch (error) {
            notify(error.message)
            logout.disabled = false
        }
    }
}

let records = []
const list = $('#records')

function recordsNotice(title, text, label, href) {
    const box = node('div', '', 'no-results')
    box.append(node('h3', title), node('p', text))
    if (label) {
        const action = node(href ? 'a' : 'button', label)
        if (href) action.href = href
        else action.onclick = () => {
            $('#search').value = ''
            renderRecords()
            $('#search').focus()
        }
        box.append(action)
    }
    list.replaceChildren(box)
}

function confirmRemoval(record) {
    const dialog = $('#delete-dialog')
    const cancel = $('#cancel-delete')
    const submit = $('#confirm-delete')
    const warning = $('#delete-error')
    $('#delete-name').textContent = record.analysis.summary
    warning.textContent = ''
    cancel.onclick = () => dialog.close()
    dialog.oncancel = event => {
        if (submit.disabled) event.preventDefault()
    }
    submit.onclick = async () => {
        if (submit.disabled) return
        submit.disabled = cancel.disabled = true
        submit.textContent = tr('O‘chirilmoqda…')
        warning.textContent = ''
        try {
            const status = await api('/api/history/' + record.id + '/', undefined, 'DELETE')
            records = records.filter(item => item.id !== record.id)
            dialog.close()
            renderRecords()
            $('#search').focus({preventScroll: true})
            notify(status === 'missing' ? tr('Tahlil topilmadi.') : tr('Tahlil o‘chirildi.'))
        } catch (error) {
            warning.textContent = error.message
        } finally {
            submit.disabled = cancel.disabled = false
            submit.textContent = tr('O‘chirish')
        }
    }
    dialog.showModal()
}

function renderRecords() {
    const normalize = value => value.toLowerCase().replace(/[‘’ʻʼ']/g, '')
    const query = normalize($('#search')?.value.trim() || '')
    const items = records.filter(record => {
        const {summary, tasks, questions} = record.analysis
        const replies = (record.updates || []).map(item => item.message)
        return normalize([record.message, summary, ...tasks, ...questions, ...replies].join(' ')).includes(query)
    })
    if (onHistory) {
        $('#total').textContent = records.length ? tr('Tahlillar soni: ') + items.length : ''
        if ($('#sort').value === 'old') items.reverse()
    }
    if (!records.length) {
        recordsNotice(tr('Hozircha tahlillar yo‘q'), tr('Birinchi tahlilingiz shu yerda saqlanadi.'), tr('Xabarni tahlil qilish'), '/')
        return
    }
    if (!items.length) {
        recordsNotice(tr('Tahlil topilmadi'), tr('Boshqa so‘z bilan qidirib ko‘ring.'), tr('Qidiruvni tozalash'))
        return
    }
    list.replaceChildren()
    const dates = new Intl.DateTimeFormat(language === 'ru' ? 'ru-RU' : 'uz-UZ', {day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit',hour12:false})
    for (const record of items) {
        const link = node('a', '', 'record')
        link.href = '/?id=' + encodeURIComponent(record.id)
        const tile = node('span', '', 'tile')
        tile.innerHTML = icon('file')
        const text = node('span', '', 'record-text')
        text.append(node('strong', record.analysis.summary), node('small', record.message))
        if (record.updates?.length) text.append(node('small', tr('Yangilanish') + ' · ' + record.updates.length))
        const time = node('time', dates.format(new Date(record.created_at)))
        time.dateTime = record.created_at
        link.append(tile, text, time)
        const row = node('div', '', 'history-row')
        const remove = node('button', '', 'remove-record')
        remove.innerHTML = icon('trash')
        remove.title = tr('O‘chirish')
        remove.setAttribute('aria-label', remove.title + ' · ' + record.analysis.summary)
        remove.setAttribute('aria-haspopup', 'dialog')
        remove.onclick = () => confirmRemoval(record)
        row.append(link, remove)
        list.append(row)
    }
}

async function loadRecords() {
    recordsNotice(tr('Tarix yuklanmoqda…'), '')
    try {
        records = await api('/api/history/')
        renderRecords()
    } catch (error) {
        recordsNotice(tr('Tarixni yuklab bo‘lmadi'), error.message, tr('Qayta urinish'), location.href)
    }
}

async function openRecord(id) {
    setBusy(true)
    try {
        const data = await api('/api/history/')
        const selected = data.find(record => String(record.id) === id)
        if (!selected) return notify(tr('Bu tahlil tarixingizda topilmadi.'))
        message.value = selected.message
        refresh()
        showResult(selected)
    } catch (error) {
        notify(error.message)
    } finally {
        setBusy(false)
    }
}

const message = $('#message')
const result = $('#result')
const empty = result?.firstElementChild
const copy = $('#copy')
const analyze = $('#analyze')
const replyPanel = $('#reply-panel')
const replyText = $('#reply-text')
const replyStatus = $('#reply-status')
const generateReply = $('#generate-reply')
const copyReply = $('#copy-reply')
let replyRequest = 0

function resetReply() {
    hideUpdates()
    replyRequest++
    replyPanel.hidden = true
    replyText.value = ''
    replyText.hidden = true
    copyReply.hidden = true
    generateReply.hidden = false
    generateReply.disabled = false
    replyPanel.removeAttribute('aria-busy')
}

function offerReply(id) {
    resetReply()
    replyPanel.hidden = false
    replyStatus.textContent = tr('AI tahlildagi savollar asosida inglizcha xat yozadi.')
    generateReply.onclick = async () => {
        const request = ++replyRequest
        generateReply.disabled = true
        replyPanel.setAttribute('aria-busy', 'true')
        replyStatus.textContent = tr('Javob tayyorlanmoqda…')
        try {
            const data = await api('/api/reply/', {analysis_id: id})
            if (request !== replyRequest) return
            if (!data.reply?.trim()) throw new Error()
            replyText.value = data.reply
            replyText.hidden = false
            generateReply.hidden = true
            copyReply.hidden = false
            copyReply.disabled = false
            replyStatus.textContent = tr('Nusxalashdan oldin matnni tahrirlashingiz mumkin.')
            replyText.style.height = 'auto'
            replyText.style.height = (replyText.scrollHeight + 4) + 'px'
            replyPanel.scrollIntoView({block:'nearest'})
        } catch {
            if (request === replyRequest) replyStatus.textContent = tr('Javob tayyorlab bo‘lmadi. Qayta urinib ko‘ring.')
        } finally {
            if (request === replyRequest) {
                generateReply.disabled = false
                replyPanel.removeAttribute('aria-busy')
            }
        }
    }
    replyText.oninput = () => copyReply.disabled = !replyText.value.trim()
    copyReply.onclick = async () => {
        try {
            await navigator.clipboard.writeText(replyText.value)
            notify(tr('Javob nusxalandi.'))
        } catch {
            replyText.focus()
            replyText.select()
            notify(tr('Belgilangan matndan nusxa oling.'))
        }
    }
}

const follow = $('#follow')
const composer = $('#follow-form')
const followText = $('#follow-text')
const compose = $('#compose')
const changes = $('#changes')
const followStatus = $('#follow-status')
const sendUpdate = $('#follow-form button')
let activeBrief = null

function toggleComposer(open) {
    composer.hidden = !open
    compose.setAttribute('aria-expanded', String(open))
    compose.lastChild.textContent = open ? tr('Yopish') : tr('Javob qo‘shish')
    if (open) followText.focus()
}

function hideUpdates() {
    activeBrief = null
    follow.hidden = true
    changes.replaceChildren()
    followText.value = ''
    followStatus.textContent = ''
    toggleComposer(false)
}

function drawUpdates() {
    const groups = [
        ['agreed', 'Kelishildi'],
        ['postponed', 'Keyinga qoldirildi'],
        ['new_requirements', 'Yangi talablar'],
        ['open_questions', 'Ochiq savollar']
    ]
    changes.replaceChildren()
    const entries = activeBrief.updates
    entries.forEach((entry, index) => {
        const row = node('details')
        row.open = index === 0
        const head = node('summary')
        head.append(node('strong', tr('Yangilanish') + ' ' + (entries.length - index)))
        if (entry.created_at) {
            const date = new Date(entry.created_at)
            head.append(node('time', date.toLocaleString(language === 'ru' ? 'ru-RU' : 'uz-UZ', {dateStyle:'short', timeStyle:'short'})))
        }
        head.insertAdjacentHTML('beforeend', icon('next'))
        const grid = node('div', '', 'change-grid')
        for (const [key, title] of groups) {
            const part = node('section', '', key)
            part.append(node('h3', tr(title)))
            const items = entry.result[key]
            if (items?.length) {
                const ul = node('ul')
                for (const item of items) ul.append(node('li', item))
                part.append(ul)
            } else part.append(node('p', tr('Yo‘q')))
            grid.append(part)
        }
        row.append(head, node('blockquote', entry.message), grid)
        changes.append(row)
    })
}

function showUpdates(record) {
    hideUpdates()
    const brief = {id: record.id, updates: [...(record.updates || [])].sort((a,b) => b.id - a.id)}
    activeBrief = brief
    follow.hidden = false
    compose.disabled = false
    followText.readOnly = false
    compose.onclick = () => toggleComposer(composer.hidden)
    followText.oninput = () => {
        $('#follow-count').textContent = followText.value.length + ' / 5 000'
        sendUpdate.disabled = !followText.value.trim()
        followStatus.textContent = ''
    }
    followText.oninput()
    drawUpdates()
    composer.onsubmit = async event => {
        event.preventDefault()
        const text = followText.value.trim()
        if (!text || sendUpdate.disabled) return
        compose.disabled = sendUpdate.disabled = followText.readOnly = true
        followStatus.textContent = tr('AI javobni solishtirmoqda…')
        followStatus.className = 'pending'
        try {
            const data = await api('/api/brief/update/', {analysis_id: brief.id, message: text, language})
            if (activeBrief !== brief) return
            if (!data.update || data.analysis_id !== brief.id) throw new Error(tr('Natija olinmadi. Qayta urinib ko‘ring.'))
            brief.updates.unshift({id: data.id, message: text, created_at: data.created_at, result: data.update})
            drawUpdates()
            followText.value = ''
            followText.oninput()
            toggleComposer(false)
            followStatus.textContent = tr('Yangilanish tarixga saqlandi.')
            changes.querySelector('summary').focus()
        } catch (error) {
            if (activeBrief !== brief) return
            followStatus.className = 'failed'
            followStatus.textContent = error.message
            sendUpdate.disabled = false
        } finally {
            if (activeBrief === brief) {
                compose.disabled = followText.readOnly = false
                followStatus.classList.remove('pending')
            }
        }
    }
}

function refresh() {
    resetReply()
    $('#count').textContent = message.value.length + ' / 5 000'
    $('#clear').hidden = !message.value
    copy.hidden = true
    result.replaceChildren(empty)
}

function edited() {
    if (location.search) history.replaceState(null, '', '/')
    refresh()
}

function showResult(record) {
    const analysis = record.analysis
    const box = node('div', '', 'summary')
    function heading(symbol, title) {
        const h = node('h3', title)
        h.insertAdjacentHTML('afterbegin', icon(symbol))
        box.append(h)
    }
    function section(symbol, title, items, fallback) {
        heading(symbol, title)
        if (!items.length) {
            box.append(node('p', fallback))
            return
        }
        const ul = node('ul')
        for (const item of items) ul.append(node('li', item))
        box.append(ul)
    }
    heading('file', tr('Qisqacha mazmun'))
    box.append(node('p', analysis.summary))
    section('tasks', tr('Vazifalar'), analysis.tasks, tr('Aniq vazifa ko‘rsatilmagan.'))
    section('question', tr('Mijozga savollar'), analysis.questions, tr('Qo‘shimcha savol yo‘q.'))
    result.replaceChildren(box)
    copy.hidden = false
    offerReply(record.id)
    showUpdates(record)
    const key = 'briefly.follow.' + location.search
    const draft = sessionStorage.getItem(key)
    if (draft) {
        sessionStorage.removeItem(key)
        followText.value = draft
        followText.oninput()
        toggleComposer(true)
    }
}

function setBusy(busy) {
    message.readOnly = busy
    document.querySelectorAll('.editor button').forEach(button => button.disabled = busy)
    analyze.setAttribute('aria-busy', String(busy))
}

async function analyzeMessage() {
    const text = message.value.trim()
    if (!text) {
        notify(tr('Avval xabar yozing yoki «Namuna»ni tanlang.'))
        message.focus()
        return
    }
    if (!account) {
        toLogin()
        return
    }
    setBusy(true)
    resetReply()
    copy.hidden = true
    const loading = node('div', '', 'empty')
    loading.append(node('div', '', 'spinner'), node('h3', tr('Xabar tahlil qilinmoqda…')))
    result.replaceChildren(loading)
    if (matchMedia('(max-width: 760px)').matches) {
        $('.output').scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',block:'nearest'})
    }
    try {
        const record = await api('/api/analyzer/', {message: text, language})
        showResult(record)
        history.replaceState(null, '', '/?id=' + encodeURIComponent(record.id))
    } catch (error) {
        const warning = node('div', '', 'empty')
        warning.append(node('h3', tr('Tahlil bajarilmadi')), node('p', error.message))
        result.replaceChildren(warning)
    } finally {
        setBusy(false)
    }
}

function setupEditor() {
    const example = tr('Salom! Kiyimlar uchun internet-do‘kon kerak. Mahsulotlarni o‘zimiz qo‘shib, narxlarini yangilab tursak. Xaridorlar o‘lcham va rang bo‘yicha qidira olsin. Buyurtmalar Telegramga kelsin.')
    message.oninput = edited
    $('#clear').onclick = () => {
        message.value = ''
        edited()
        message.focus()
    }
    $('.example').onclick = () => {
        if (message.value.trim() && message.value !== example && !confirm(tr('Matningiz namuna bilan almashtirilsinmi?'))) return
        message.value = example
        edited()
    }
    $('#paste').onclick = async () => {
        try {
            const text = await navigator.clipboard.readText()
            const room = message.maxLength - message.value.length + message.selectionEnd - message.selectionStart
            message.setRangeText(text.slice(0,room),message.selectionStart,message.selectionEnd,'end')
            edited()
            if (text.length > room) notify(tr('Faqat 5 000 ta belgigacha joylash mumkin.'))
        } catch {
            notify(tr('Matnni Ctrl + V bilan yoki maydonni bosib turib joylang.'))
        }
        message.focus()
    }
    analyze.onclick = analyzeMessage
    copy.onclick = async () => {
        try {
            await navigator.clipboard.writeText(result.innerText)
            notify(tr('Natija nusxalandi.'))
        } catch {
            window.getSelection().selectAllChildren(result)
            notify(tr('Belgilangan matndan nusxa oling.'))
        }
    }
    if (account && !location.search) {
        message.value = sessionStorage.getItem(draftKey) || ''
        sessionStorage.removeItem(draftKey)
    }
    const switchedDraft = sessionStorage.getItem('briefly.switchDraft')
    if (switchedDraft !== null) {
        message.value = switchedDraft
        sessionStorage.removeItem('briefly.switchDraft')
    }
    refresh()
}

async function start() {
    if (onAuth) {
        if (account) location.replace(destination)
        else setupAuth()
        return
    }
    if (onHistory && !account) {
        location.replace(loginLink)
        return
    }
    setupHeader()
    if (onHistory) {
        await loadRecords()
        $('#search').oninput = renderRecords
        $('#sort').onchange = renderRecords
    } else {
        setupEditor()
        const id = new URLSearchParams(location.search).get('id')
        if (account && id) await openRecord(id)
    }
}

window.addEventListener('pageshow', event => {
    if (event.persisted) location.reload()
})
start()

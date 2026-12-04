import vine, { SimpleMessagesProvider } from '@vinejs/vine'

export const videoValidator = vine.create({
    title: vine.string().trim().minLength(1),
    description: vine.string().nullable().optional(),
    video: vine.file({
        size: '15mb',
        extnames: ['mp4'],
    }),
})

videoValidator.messagesProvider = new SimpleMessagesProvider({
    'title.required': 'Por favor, preencha o título do vídeo.',
    'title.minLength': 'Digite pelo menos 1 caractere no título do vídeo.',
    'title.string': 'Escreva o título do vídeo em texto.',
    'description.string': 'Escreva a descrição do vídeo em texto.',
    'video.required': 'Por favor, envie um arquivo de vídeo.',
    'video.size': 'O arquivo do vídeo é muito grande. O tamanho máximo é 15MB.',
    'video.extnames': 'O arquivo do vídeo tem uma extensão inválida. Apenas arquivos MP4 são permitidos.',
})
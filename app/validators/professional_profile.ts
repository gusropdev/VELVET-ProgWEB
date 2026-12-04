import vine, { SimpleMessagesProvider } from '@vinejs/vine'

export const professionalProfileValidator = vine.create({
    displayName: vine.string().trim().minLength(3),
    bio: vine.string().nullable().optional(),
    city: vine.string().nullable().optional(),
    category: vine.string().nullable().optional(),
})

professionalProfileValidator.messagesProvider = new SimpleMessagesProvider({
    'displayName.required': 'Por favor, preencha seu nome público.',
    'displayName.minLength': 'Digite pelo menos três caracteres no nome público.',
    'displayName.string': 'Escreva seu nome público em texto.',
    'bio.string': 'Escreva uma breve descrição sobre você em texto.',
    'city.string': 'Informe o nome da sua cidade em texto.',
    'category.string': 'Informe sua categoria em texto.',
})
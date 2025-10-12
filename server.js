const { Medusa } = require('@medusajs/medusa')

const medusa = new Medusa()
medusa.start().catch(console.error)

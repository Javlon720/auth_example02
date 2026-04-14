export const userPagenation = {
    type: 'object',
    properties: {
        gender: { type: "string", enum: ['male', "female"] },
        search: { type: 'string', default: "", minLength: 0 }
    }
}
export const userResponse200 = {
    type: "string",
    properties:{
        message:{}
    }
}

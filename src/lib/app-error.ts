type AppError = Error & {statusCode:number}

const createAppError=(message:string,statusCode:number):AppError=>{
    
    const error = new Error(message) as AppError


    error.statusCode =statusCode

    return error


}
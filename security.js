import csurf from 'csurf';
import { check, validationResult } from 'express-validator';
export const csrfProtection = csurf({ cookie: true });
export const validate = (validations) => async (req,res,next)=>{ for(const v of validations) await v.run(req); const errors = validationResult(req); if(errors.isEmpty()) return next(); return res.status(400).json({ errors: errors.array() }); };

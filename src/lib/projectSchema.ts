import { z } from 'zod';
export const statuses=['planned','active','on_hold','completed','cancelled'] as const;
export const priorities=['low','medium','high','critical'] as const;
export const projectSchema=z.object({name:z.string().min(2,'Project name must be at least 2 characters.'),description:z.string().min(10,'Description must be at least 10 characters.'),objective:z.string().min(10,'Objective must be at least 10 characters.'),client_name:z.string().min(2,'Client name is required.'),status:z.enum(statuses,{error:'Select a valid status.'}),priority:z.enum(priorities,{error:'Select a valid priority.'}),start_date:z.string().min(1,'Start date is required.'),due_date:z.string().min(1,'Due date is required.'),owner_id:z.string().uuid('Owner ID must be a valid UUID.')}).refine((d)=>new Date(d.due_date)>=new Date(d.start_date),{message:'Due date must be on or after the start date.',path:['due_date']});
export type ProjectFormValues=z.infer<typeof projectSchema>;

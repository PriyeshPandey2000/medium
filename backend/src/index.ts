import { Hono } from 'hono'
import { PrismaClient } from './generated/prisma/client'
import { withAccelerate } from '@prisma/extension-accelerate'
import { sign } from 'hono/jwt'

const app = new Hono<{
  Bindings:{
    DATABASE_URL:string
  }
}>()

app.get('/', (c) => {
  return c.text('Hello Hono!')
})

app.post('/api/v1/user/signup',async (c)=>{
  const prisma = new PrismaClient({
    accelerateUrl: c.env.DATABASE_URL,
}).$extends(withAccelerate())
const body= await c.req.json();
const user=await prisma.user.create({
  data:{
    email:body.email,
    password:body.password
  }
})
// const payload={
//    email:body.email,
//     password:body.password
// }
const secret='nund99'
const token=await sign({id:user.id},secret);
  return c.json({
    jwt:token
  });
})
app.post('/api/v1/user/signin',async (c)=>{
   const prisma = new PrismaClient({
    accelerateUrl: c.env.DATABASE_URL,
}).$extends(withAccelerate());
const body =await c.req.json();
const user=await prisma.user.findUnique({
  where:{
    email:body.email
  }
})
if(!user){
  return c.json({error:"no user"});
}


const jwt=await sign({id:user.id},"dcsdc");
  return c.json({jwt});
})
app.put('/api/v1/blog',(c)=>{
  return c.text('signin route');
})
app.get('/api/v1/blog/:id', (c) => {
  return c.text('Hello Hono!')
})
app.get('/api/v1/blog/bulk', (c) => {
  return c.text('Hello Hono!')
})



export default app

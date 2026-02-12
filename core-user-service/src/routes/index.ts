import { Router } from "express";

const router = Router()

router.get('/api/health-check', (req, res) => {
    res.send('Hello World!')
})


export default router
import { Router, type IRouter } from "express";
import healthRouter from "./health";
import identitiesRouter from "./identities";

const router: IRouter = Router();

router.use(healthRouter);
router.use(identitiesRouter);

export default router;

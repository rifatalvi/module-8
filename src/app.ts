import express, {
  type Application,
  type Request,
  type Response,
} from "express";

import fs from "fs";
import { userRoute } from "./modules/users/user.route";
import { profileRoute } from "./modules/profile/profile.route";
import { authRoute } from "./modules/auth/auth.route";
import logger from "./middleware/logger";
const app: Application = express();

app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));

app.use(logger);



app.get("/", (req: Request, res: Response) => {
  //   console.log(req);
  //   res.send("This is root route");
  res.status(200).json({
    success: true,
    message: "This is root route",
    author: "PH",
  });
});
app.use("/api/v1/users" , userRoute);
app.use("/api/v1/profile", profileRoute);
app.use("/api/v1/auth", authRoute);


// req.url => /prod/123




export default app;

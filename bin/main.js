"use strict";

const { App } = require("subservience");

const defaultRouter = require("./router/default");

const app = new App();

app.use(defaultRouter);

app.listen(8888);

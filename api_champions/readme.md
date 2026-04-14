1. npm init
2. crear index.js para ejecutar con node
3. cambiamos a type=modules

```bash
(node:948) [MODULE_TYPELESS_PACKAGE_JSON] Warning: Module type of file:///F:/DAW_2/M0613_Desenvolupament_Web_Servidor/14_04_2026/api_champions/index.js is not specified and it doesn't parse as CommonJS.
Reparsing as ES module because module syntax was detected. This incurs a performance overhead.
To eliminate this warning, add "type": "module" to F:\DAW_2\M0613_Desenvolupament_Web_Servidor\14_04_2026\api_champions\package.json.
(Use `node --trace-warnings ...` to show where the warning was created)
```

Indica que no podemos usar import
para solucionarlo en el package.json el type:module

```
  "type": "module",
```

4. importamos express
5. creamos app = express()
6. levantamos servidor con app.listen (puerto, function callback)

```
Access to fetch at 'http://localhost:3000/api/equipos' from origin 'http://localhost:5173' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.
```

para solucionar lo de cors

```index.js
    app.use(cors());
```

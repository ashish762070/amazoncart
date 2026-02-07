rm -rf node_modules package-lock.json   # delete old modules
npm install                             # install everything in package.json
npm install @vitejs/plugin-react --save-dev
npm install react react-dom

npm run dev

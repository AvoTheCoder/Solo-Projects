PROJECT STRUCTURE 
ytapp/
  client/   → React (Vite) frontend
  server/   → Express backend
  package.json (root) → runs both projects concurrently



CREATE PROJECT FOLDERS 
mkdir ytapp
cd ytapp
mkdir client server




CREATE REACT APP (VITE)
cd client
npm create vite@latest . --template react
npm install
cd ..


CREATE EXPRESS SERVER
cd server
npm init -y
npm install express cors socket.io
npm install -D nodemon
cd ..


CREATE ROOT PACKAGE.JSON
npm init -y
npm install -D concurrently

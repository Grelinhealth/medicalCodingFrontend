FROM node:18.16-slim

RUN npm install -g npm@9.7.2

EXPOSE 3001

WORKDIR /process

COPY ./package.json /process/

RUN npm install --legacy-peer-deps

COPY . .

CMD [ "npm","run","dev" ]

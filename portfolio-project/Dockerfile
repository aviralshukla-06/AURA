FROM node:20-alpine

WORKDIR /app

COPY ./packege.* ./package.*

RUN npm install

COPY . .

RUN tsc -b 
EXPOSE 3000

CMD [ "npm", "run", "build" ]

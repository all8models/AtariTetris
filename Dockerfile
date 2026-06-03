FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
# During development, source files are mapped via volumes
EXPOSE 3000
CMD ["npm", "run", "dev"]

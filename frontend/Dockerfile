FROM node:24-alpine
# Tạo folder trong container
WORKDIR /app

# Copy file package.json và package-lock.json
COPY package*.json ./

# Cài đặt dependencies
RUN npm install


# Copy toàn bộ mã nguồn
COPY . .

# Build
RUN npm run build

# Expose -> Mang tính tài liệu để biết app đang chạy port: 
EXPOSE 3000

# Chạy
CMD ["npm", "start"]
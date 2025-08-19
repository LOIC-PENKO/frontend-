resource "aws_instance" "dev_environment" {
  ami           = var.ami_id
  instance_type = var.instance_type

  tags = {
    Name = "DevEnvironment-${count.index}"
  }

  count = var.environment_count
}

resource "aws_security_group" "dev_sg" {
  name        = "dev_sg"
  description = "Allow inbound traffic for development environment"

  ingress {
    from_port   = 80
    to_port     = 80
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  ingress {
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }
}

resource "aws_db_instance" "dev_db" {
  identifier         = "dev-db"
  engine             = var.db_engine
  instance_class     = var.db_instance_class
  allocated_storage   = var.db_allocated_storage
  username           = var.db_username
  password           = var.db_password
  db_name            = var.db_name
  skip_final_snapshot = true
}

output "instance_ips" {
  value = aws_instance.dev_environment[*].public_ip
}

output "db_endpoint" {
  value = aws_db_instance.dev_db.endpoint
}
Vagrant.configure("2") do |config|
  config.vm.box = "hashicorp/bionic64"

    # Manager VM configuration
    config.vm.define "hlf" do |hlf|
      hlf.vm.network "forwarded_port", guest: 80, host: 8081, host_ip: "127.0.0.1"
      hlf.vm.network "forwarded_port", guest: 9443, host: 9443
      hlf.vm.network "forwarded_port", guest: 8080, host: 8080
      hlf.vm.network "forwarded_port", guest: 7054, host: 7054
      hlf.vm.network "private_network", ip: "192.168.33.10"

      hlf.vm.synced_folder "E:/thesis/english/hlf", "/home/vagrant/"

      # VirtualBox resources
        config.vm.provider "virtualbox" do |vb|
          vb.memory = 4096
          vb.cpus = 2
      end

      # Provision
        config.vm.provision "shell", inline: <<-SHELL
          set -e

          echo "==> Updating system"
          sudo apt-get update -y
          sudo apt-get upgrade -y

          echo "==> Install Docker"
          curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo apt-key add -
          sudo add-apt-repository "deb [arch=amd64] https://download.docker.com/linux/ubuntu bionic stable"
          sudo apt-get update -y
          sudo apt-get install -y docker-ce docker-ce-cli containerd.io
          sudo usermod -aG docker vagrant

          echo "==> Install Docker Compose"
          VER=1.23.2
          sudo curl -L https://github.com/docker/compose/releases/download/${VER}/docker-compose-$(uname -s)-$(uname -m) \
            -o /usr/local/bin/docker-compose
          sudo chmod +x /usr/local/bin/docker-compose

          echo "==> Fix permissions"
          sudo chown -R vagrant:vagrant /home/vagrant/project

          echo "==> Verify Installation"
          docker -v
          docker-compose -v

          echo "==> Provision finished successfully!"
        SHELL

        config.vm.box_check_update = false
    end

#   # Manager VM configuration
#   config.vm.define "manager" do |manager|
#     manager.vm.network "forwarded_port", guest: 80, host: 8081, host_ip: "127.0.0.1"
#     manager.vm.network "forwarded_port", guest: 9443, host: 9443
#     manager.vm.network "forwarded_port", guest: 8080, host: 8080
#     manager.vm.network "private_network", ip: "192.168.33.10"
#
#     manager.vm.synced_folder "D:/raft/HLF", "/home/ubuntu/hlf-docker-swarm"
#
#     manager.vm.provision "shell", inline: <<-SCRIPT
#       # Rename the vagrant user to manager
#       sudo usermod -l ubuntu vagrant
#       sudo groupmod -n ubuntu vagrant
#       sudo usermod -d /home/ubuntu -m ubuntu
#
#       # Update sudoers file
#       sudo sed -i 's/vagrant ALL=(ALL:ALL) NOPASSWD:ALL/ubuntu ALL=(ALL:ALL) NOPASSWD:ALL/' /etc/sudoers
#
#       # Update profile and bashrc
#       echo "cd /vagrant" >> /home/ubuntu/.profile
#       echo "cd /vagrant" >> /home/ubuntu/.bashrc
#       echo "All good!!"
#     SCRIPT
#   end
#
#   # Worker1 VM configuration
#   config.vm.define "worker1" do |worker1|
#     worker1.vm.network "forwarded_port", guest: 80, host: 8082, host_ip: "127.0.0.1"
#     worker1.vm.network "private_network", ip: "192.168.33.11"
#
#     worker1.vm.synced_folder "D:/raft/HLF", "/home/ubuntu/hlf-docker-swarm"
#
#         worker1.vm.provision "shell", inline: <<-SCRIPT
#           # Rename the vagrant user to manager
#           sudo usermod -l ubuntu vagrant
#           sudo groupmod -n ubuntu vagrant
#           sudo usermod -d /home/ubuntu -m ubuntu
#
#           # Update sudoers file
#           sudo sed -i 's/vagrant ALL=(ALL:ALL) NOPASSWD:ALL/ubuntu ALL=(ALL:ALL) NOPASSWD:ALL/' /etc/sudoers
#
#           # Update profile and bashrc
#           echo "cd /vagrant" >> /home/ubuntu/.profile
#           echo "cd /vagrant" >> /home/ubuntu/.bashrc
#           echo "All good!!"
#         SCRIPT
#   end
#
#   # Worker2 VM configuration
#   config.vm.define "worker2" do |worker2|
#     worker2.vm.network "forwarded_port", guest: 80, host: 8083, host_ip: "127.0.0.1"
#     worker2.vm.network "private_network", ip: "192.168.33.12"
#
#     worker2.vm.synced_folder "D:/raft/HLF", "/home/ubuntu/hlf-docker-swarm"
#
#             worker2.vm.provision "shell", inline: <<-SCRIPT
#               # Rename the vagrant user to manager
#               sudo usermod -l ubuntu vagrant
#               sudo groupmod -n ubuntu vagrant
#               sudo usermod -d /home/ubuntu -m ubuntu
#
#               # Update sudoers file
#               sudo sed -i 's/vagrant ALL=(ALL:ALL) NOPASSWD:ALL/ubuntu ALL=(ALL:ALL) NOPASSWD:ALL/' /etc/sudoers
#
#               # Update profile and bashrc
#               echo "cd /vagrant" >> /home/ubuntu/.profile
#               echo "cd /vagrant" >> /home/ubuntu/.bashrc
#               echo "All good!!"
#             SCRIPT
#   end
end

import re
import subprocess


def download_image(url):
    path = re.sub("http://blog.prismatic.pink/wp-content/", "", url)
    folder = "/".join(path.split("/")[:-1])
    subprocess.run(["mkdir", "-p", folder])
    subprocess.run(["curl", "-o", path, url])


def main():
    try:
        # feed from a file generated from ack, such as:
        # `ack http://blog.prismatic.pink/wp-content > ../occurrences.txt`
        line = input()
        while line is not None:
            matches = re.findall(r'\"(http://blog.prismatic.pink/wp-content/uploads/.+?)\"', line)
            for match in matches:
                download_image(match)
            line = input()
    except EOFError:
        pass


if __name__ == "__main__":
    main()


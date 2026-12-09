import queue
import threading
from threading import Thread


class AgentWorker:
    def __init__(self, maxThreads):
        self.thread_available = threading.Condition()
        self.consumer = Consumer(maxThreads)

    def queueFunction(self, func, args):
        self.consumer.add_to_queue((func, args))

    def join(self):
        self.consumer.no_work()


class Consumer:
    def __init__(self, maxThreads):
        self.nbrThreads = 0
        self.maxThreads = maxThreads
        self.q = queue.Queue()
        self.time_to_exit = threading.Condition()
        self.work_available = threading.Condition()
        self.dequeue = Thread(target=self.execute_work, args=())
        self.dequeue.daemon = True
        self.dequeue.start()

    def add_to_queue(self, t):
        self.q.put(t)
        with self.work_available:
            self.work_available.notify()

    def execute_work(self, t=None):
        while True:
            while self.q.empty():
                if self.nbrThreads == 0:
                    with self.time_to_exit:
                        self.time_to_exit.notify()

                with self.work_available:
                    self.work_available.wait()

            while self.nbrThreads < self.maxThreads:
                self.nbrThreads += 1
                work = self.q.get()
                t = Thread(target=self.go, args=(work[0], work[1]))
                t.start()

    def go(self, func, args):
        func(args)
        self.nbrThreads -= 1

        with self.work_available:
            self.work_available.notify()

    def no_work(self):
        with self.time_to_exit:
            self.time_to_exit.wait()


def main():
    print("AgentWorker is a class you create in your code and is not intended to be called from the command line")


if __name__ == '__main__':
    main()

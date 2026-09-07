def binary_search(list , item):
   low = 0
   high = len(list) -1
   while low<=high:
    mid = (low + high) // 2
    if list[mid] == item:
        return mid
    elif list[mid] > item:
        high = mid - 1
    elif list[mid] < item :
        low = mid +1
   return None

# ==================================================================================

def first_occurance(list , item):
   low = 0
   high = len(list) -1
   first_occurance_index = None
   while low<=high:
       mid = (low + high) // 2
       if list[mid] == item:
           first_occurance_index=mid
           high = mid - 1
       elif list[mid] > item:
           high = mid - 1
       elif list[mid] < item :
           low = mid +1
   if first_occurance_index:
       return first_occurance_index
   else:
       return None

# =======================================================================================

def game():
    print("welcome to finding the number game")
    print("think about a number from 1 to 100")
    a = input("if you think of a number please enter yes")
    if a == "yes":
        low = 0 
        high = 100
        while low <= high:
            middle = (low+high) // 2
            d = input(f"type yes if the number  is {middle}")
            if d == "yes":
                print("wow..!! THE NUMBER IS FOUND SUCCESSFULLY")
                break
            else:
                j = input("type whether the number is greater or smaller")
                if j == "greater":
                    low = middle + 1
                elif j == "smaller":
                    high = middle - 1
        
        print("THANK YOU FOR PLAYING")
        
    else:
        print("okay..!! my bad")
    

# ========================================================================================================
def find_days(weights , capacity):
        days = 1
        limit = 0
        for i in weights:
            limit += i
            if limit > capacity:
                days += 1
                limit = i
        return days
    
def find_min_capacity(weights, D):
    max_weight = max(weights)
    limit = sum(weights)
    
    while max_weight < limit:
        mid = (max_weight + limit) // 2
        days_count = find_days(weights, mid)
        if days_count <= D:
            limit= mid
        else:
            max_weight = mid + 1
    return max_weight

def shipWithinDays(weights, D):
    # Helper function to check if a given capacity works
    def can_ship(capacity):
        days = 1
        current_load = 0

        for w in weights:
            if current_load + w > capacity:
                days += 1
                current_load = w
            else:
                current_load += w

        return days <= D

    # Binary search boundaries
    left = max(weights)      # minimum possible capacity
    right = sum(weights)     # maximum possible capacity

    # Binary search
    while left < right:
        mid = (left + right) // 2

        if can_ship(mid):
            right = mid      # try smaller capacity
        else:
            left = mid + 1   # need larger capacity

    return left

            
weights = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
D = 5

# print(find_min_capacity(weights, D))

# print(shipWithinDays(weights, D))


# ============================================================================================================================

def max_sum_split(nums , k):
    a = sum(nums)
    b= max(nums)
    lenn = len(nums)
    count = lenn // k
    g=0
    h={}
    l=0
    for i in nums:
        if g <= count:
            
            
            
            
    

nums = [7, 2, 5, 10, 8]
k = 2


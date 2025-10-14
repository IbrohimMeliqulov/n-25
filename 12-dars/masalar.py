# def moveZeroes(nums:list)->list:
#     lst=[]
#     count=0
#     for i in nums:
#         if i!=0:
#             lst.append(i)
#         else:
#             count+=1
#     for i in range(count):
#         lst.appen(0)

#     print(lst)


# nums = [0,1,0,3,12]
# print(moveZeroes(nums))


def moveZeroes( nums: list[int]) -> None:
    """
    Do not return anything, modify nums in-place instead.
    """
    count=0
    lst=[]
    for i in nums:
        if i!=0:
            lst.append(i)
        else:
            count+=1
    for i in range(count):
        lst.append(0)
    nums=lst
    print(nums)



nums = [0,1,0,3,12]
print(moveZeroes(nums))